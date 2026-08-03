from fastapi import FastAPI, File, UploadFile, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from sqlalchemy.orm import Session
from typing import List
import os
import shutil
from datetime import datetime

from .database import engine, get_db
from . import models, schemas, crud

# Crear tablas
models.Base.metadata.create_all(bind=engine)

# Crear carpeta de uploads
os.makedirs("uploads/faces", exist_ok=True)

app = FastAPI(title="Cafetería API", version="1.0.0")

# CORS para React Native
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Servir archivos estáticos
app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")

# ============ USUARIOS ============
@app.post("/api/users", response_model=schemas.UsuarioResponse)
def create_user(
    nombre: str,
    correo: str,
    rol: str = "cliente",
    imagen: UploadFile = File(None),
    db: Session = Depends(get_db)
):
    # Verificar si el correo ya existe
    if crud.get_usuario_by_correo(db, correo):
        raise HTTPException(status_code=400, detail="El correo ya está registrado")
    
    # Guardar imagen
    imagen_path = None
    if imagen:
        ext = imagen.filename.split(".")[-1]
        filename = f"{datetime.now().timestamp()}.{ext}"
        filepath = f"uploads/faces/{filename}"
        with open(filepath, "wb") as buffer:
            shutil.copyfileobj(imagen.file, buffer)
        imagen_path = filepath
    
    usuario_data = schemas.UsuarioCreate(nombre=nombre, correo=correo, rol=rol)
    return crud.create_usuario(db, usuario_data, imagen_path)

@app.get("/api/users", response_model=List[schemas.UsuarioResponse])
def get_users(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    return crud.get_usuarios(db, skip, limit)

@app.get("/api/users/{user_id}", response_model=schemas.UsuarioResponse)
def get_user(user_id: int, db: Session = Depends(get_db)):
    user = crud.get_usuario(db, user_id)
    if not user:
        raise HTTPException(status_code=404, detail="Usuario no encontrado")
    return user

@app.post("/api/login", response_model=schemas.LoginResponse)
def login(login_data: schemas.LoginRequest, db: Session = Depends(get_db)):
    user = crud.get_usuario_by_correo(db, login_data.correo)
    if not user:
        return schemas.LoginResponse(
            success=False,
            message="Usuario no encontrado",
            usuario=None
        )
    
    # Aquí iría la lógica de DeepFace
    # Por ahora, login exitoso si el correo existe
    
    return schemas.LoginResponse(
        success=True,
        message="Login exitoso",
        usuario=user
    )

# ============ CATEGORIAS ============
@app.post("/api/categories", response_model=schemas.CategoriaResponse)
def create_category(categoria: schemas.CategoriaCreate, db: Session = Depends(get_db)):
    return crud.create_categoria(db, categoria)

@app.get("/api/categories", response_model=List[schemas.CategoriaResponse])
def get_categories(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    return crud.get_categorias(db, skip, limit)

@app.put("/api/categories/{category_id}", response_model=schemas.CategoriaResponse)
def update_category(category_id: int, categoria: schemas.CategoriaUpdate, db: Session = Depends(get_db)):
    db_categoria = crud.update_categoria(db, category_id, categoria)
    if not db_categoria:
        raise HTTPException(status_code=404, detail="Categoría no encontrada")
    return db_categoria

@app.delete("/api/categories/{category_id}")
def delete_category(category_id: int, db: Session = Depends(get_db)):
    if not crud.delete_categoria(db, category_id):
        raise HTTPException(status_code=404, detail="Categoría no encontrada o tiene productos")
    return {"message": "Categoría eliminada"}

# ============ PRODUCTOS ============
@app.post("/api/products", response_model=schemas.ProductoResponse)
def create_product(
    nombre: str,
    descripcion: str = None,
    precio: float = 0.0,
    stock: int = 0,
    categoria_id: int = 1,
    activo: bool = True,
    imagen: UploadFile = File(None),
    db: Session = Depends(get_db)
):
    # Guardar imagen
    imagen_path = None
    if imagen:
        ext = imagen.filename.split(".")[-1]
        filename = f"{datetime.now().timestamp()}.{ext}"
        filepath = f"uploads/productos/{filename}"
        os.makedirs("uploads/productos", exist_ok=True)
        with open(filepath, "wb") as buffer:
            shutil.copyfileobj(imagen.file, buffer)
        imagen_path = filepath
    
    producto_data = schemas.ProductoCreate(
        nombre=nombre,
        descripcion=descripcion,
        precio=precio,
        stock=stock,
        activo=activo,
        categoria_id=categoria_id
    )
    return crud.create_producto(db, producto_data, imagen_path)

@app.get("/api/products", response_model=List[schemas.ProductoResponse])
def get_products(skip: int = 0, limit: int = 100, activo: bool = None, db: Session = Depends(get_db)):
    return crud.get_productos(db, skip, limit, activo)

@app.get("/api/products/category/{category_id}", response_model=List[schemas.ProductoResponse])
def get_products_by_category(category_id: int, db: Session = Depends(get_db)):
    return crud.get_productos_by_categoria(db, category_id)

@app.put("/api/products/{product_id}", response_model=schemas.ProductoResponse)
def update_product(product_id: int, producto: schemas.ProductoUpdate, db: Session = Depends(get_db)):
    db_producto = crud.update_producto(db, product_id, producto)
    if not db_producto:
        raise HTTPException(status_code=404, detail="Producto no encontrado")
    return db_producto

@app.delete("/api/products/{product_id}")
def delete_product(product_id: int, fisico: bool = False, db: Session = Depends(get_db)):
    if not crud.delete_producto(db, product_id, fisico):
        raise HTTPException(status_code=404, detail="Producto no encontrado")
    return {"message": "Producto eliminado"}

# ============ ORDENES ============
@app.post("/api/orders", response_model=schemas.OrdenResponse)
def create_order(orden: schemas.OrdenCreate, db: Session = Depends(get_db)):
    return crud.create_orden(db, orden)

@app.get("/api/orders", response_model=List[schemas.OrdenResponse])
def get_orders(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    return crud.get_ordenes(db, skip, limit)

@app.get("/api/orders/{order_id}", response_model=schemas.OrdenResponse)
def get_order(order_id: int, db: Session = Depends(get_db)):
    orden = crud.get_orden(db, order_id)
    if not orden:
        raise HTTPException(status_code=404, detail="Orden no encontrada")
    return orden

@app.get("/api/users/{user_id}/orders", response_model=List[schemas.OrdenResponse])
def get_user_orders(user_id: int, db: Session = Depends(get_db)):
    return crud.get_ordenes_by_usuario(db, user_id)

@app.put("/api/orders/{order_id}")
def update_order_status(order_id: int, estado: str, db: Session = Depends(get_db)):
    orden = crud.update_orden_estado(db, order_id, estado)
    if not orden:
        raise HTTPException(status_code=404, detail="Orden no encontrada")
    return {"message": f"Orden actualizada a {estado}"}

# ============ HEALTH CHECK ============
@app.get("/")
def health_check():
    return {"status": "online", "message": "Cafetería API funcionando"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
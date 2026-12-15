
from fastapi import FastAPI, HTTPException
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from pydantic import BaseModel

from database import get_connection

app = FastAPI(title="Store Management System")


# Frontend connection
app.mount("/static", StaticFiles(directory="frontend"), name="static")


@app.get("/")
def home():
    return FileResponse("frontend/index.html")


# Item details
class Item(BaseModel):
    name: str
    cost: float
    quantity: int


# GET - View all items
@app.get("/items")
def get_items():

    conn = get_connection()
    items = conn.execute("SELECT * FROM items").fetchall()
    conn.close()

    return [dict(item) for item in items]


# POST - Add item
@app.post("/items")
def add_item(item: Item):

    conn = get_connection()

    cursor = conn.execute(
        "INSERT INTO items (name, cost, quantity) VALUES (?, ?, ?)",
        (item.name, item.cost, item.quantity)
    )

    conn.commit()
    item_id = cursor.lastrowid
    conn.close()

    return {"message": "Item added successfully", "id": item_id}


# PUT - Update item
@app.put("/items/{item_id}")
def update_item(item_id: int, item: Item):

    conn = get_connection()

    cursor = conn.execute(
        "UPDATE items SET name=?, cost=?, quantity=? WHERE id=?",
        (item.name, item.cost, item.quantity, item_id)
    )

    conn.commit()
    updated = cursor.rowcount
    conn.close()

    if updated == 0:
        raise HTTPException(status_code=404, detail="Item not found")

    return {"message": "Item updated successfully"}


# DELETE - Delete item
@app.delete("/items/{item_id}")
def delete_item(item_id: int):

    conn = get_connection()

    cursor = conn.execute(
        "DELETE FROM items WHERE id=?",
        (item_id,)
    )

    conn.commit()
    deleted = cursor.rowcount
    conn.close()

    if deleted == 0:
        raise HTTPException(status_code=404, detail="Item not found")

    return {"message": "Item deleted successfully"}

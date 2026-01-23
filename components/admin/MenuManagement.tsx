'use client'

import { useEffect, useState } from 'react'

interface MenuCategory {
  id: string
  name: string
  description: string | null
  displayOrder: number
}

interface MenuItem {
  id: string
  name: string
  description: string | null
  price: number
  categoryId: string
  imageUrl: string | null
  isAvailable: boolean
  isVeg: boolean
  category: MenuCategory
}

export default function MenuManagement() {
  const [categories, setCategories] = useState<MenuCategory[]>([])
  const [items, setItems] = useState<MenuItem[]>([])
  const [activeTab, setActiveTab] = useState<'items' | 'categories'>('items')
  const [showItemForm, setShowItemForm] = useState(false)
  const [showCategoryForm, setShowCategoryForm] = useState(false)
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null)
  const [editingCategory, setEditingCategory] = useState<MenuCategory | null>(null)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    await Promise.all([fetchCategories(), fetchItems()])
  }

  const fetchCategories = async () => {
    try {
      const response = await fetch('/api/menu/categories')
      const data = await response.json()
      setCategories(data.categories || [])
    } catch (error) {
      console.error('Failed to fetch categories:', error)
    }
  }

  const fetchItems = async () => {
    try {
      const response = await fetch('/api/menu?includeUnavailable=true')
      const data = await response.json()
      const allItems: MenuItem[] = []
      data.categories?.forEach((cat: any) => {
        cat.items.forEach((item: any) => {
          allItems.push({ ...item, category: cat })
        })
      })
      setItems(allItems)
    } catch (error) {
      console.error('Failed to fetch items:', error)
    }
  }

  const handleItemSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const data = {
      name: formData.get('name'),
      description: formData.get('description'),
      price: formData.get('price'),
      categoryId: formData.get('categoryId'),
      imageUrl: formData.get('imageUrl'),
      isAvailable: formData.get('isAvailable') === 'on',
      isVeg: formData.get('isVeg') === 'on',
    }

    try {
      const url = editingItem
        ? `/api/menu/items/${editingItem.id}`
        : '/api/menu/items'
      const method = editingItem ? 'PUT' : 'POST'

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (response.ok) {
        fetchData()
        setShowItemForm(false)
        setEditingItem(null)
        e.currentTarget.reset()
      } else {
        const error = await response.json()
        alert(error.error || 'Failed to save item')
      }
    } catch (error) {
      alert('Failed to save item')
    }
  }

  const handleCategorySubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const data = {
      name: formData.get('name'),
      description: formData.get('description'),
      displayOrder: parseInt(formData.get('displayOrder') as string) || 0,
    }

    try {
      const url = editingCategory
        ? `/api/menu/categories/${editingCategory.id}`
        : '/api/menu/categories'
      const method = editingCategory ? 'PUT' : 'POST'

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (response.ok) {
        fetchCategories()
        setShowCategoryForm(false)
        setEditingCategory(null)
        e.currentTarget.reset()
      } else {
        const error = await response.json()
        alert(error.error || 'Failed to save category')
      }
    } catch (error) {
      alert('Failed to save category')
    }
  }

  const handleDeleteItem = async (id: string) => {
    if (!confirm('Are you sure you want to delete this item?')) return

    try {
      const response = await fetch(`/api/menu/items/${id}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        fetchData()
      } else {
        alert('Failed to delete item')
      }
    } catch (error) {
      alert('Failed to delete item')
    }
  }

  const handleDeleteCategory = async (id: string) => {
    if (!confirm('Are you sure? This will delete all items in this category.')) return

    try {
      const response = await fetch(`/api/menu/categories/${id}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        fetchData()
      } else {
        alert('Failed to delete category')
      }
    } catch (error) {
      alert('Failed to delete category')
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('items')}
            className={`px-4 py-2 rounded-lg font-semibold ${
              activeTab === 'items'
                ? 'bg-cafe-gold text-cafe-dark'
                : 'bg-cafe-brown text-cafe-cream'
            }`}
          >
            Menu Items
          </button>
          <button
            onClick={() => setActiveTab('categories')}
            className={`px-4 py-2 rounded-lg font-semibold ${
              activeTab === 'categories'
                ? 'bg-cafe-gold text-cafe-dark'
                : 'bg-cafe-brown text-cafe-cream'
            }`}
          >
            Categories
          </button>
        </div>
        <button
          onClick={() => {
            if (activeTab === 'items') {
              setEditingItem(null)
              setShowItemForm(true)
            } else {
              setEditingCategory(null)
              setShowCategoryForm(true)
            }
          }}
          className="btn-primary"
        >
          Add {activeTab === 'items' ? 'Item' : 'Category'}
        </button>
      </div>

      {activeTab === 'items' && (
        <div className="space-y-4">
          {showItemForm && (
            <div className="card">
              <h3 className="text-xl font-bold text-cafe-gold mb-4">
                {editingItem ? 'Edit Item' : 'Add New Item'}
              </h3>
              <form onSubmit={handleItemSubmit} className="space-y-4">
                <div>
                  <label className="block text-cafe-cream mb-2">Name *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    defaultValue={editingItem?.name}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-cafe-cream mb-2">Description</label>
                  <textarea
                    name="description"
                    defaultValue={editingItem?.description || ''}
                    className="input-field"
                    rows={3}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-cafe-cream mb-2">Price *</label>
                    <input
                      type="number"
                      name="price"
                      step="0.01"
                      required
                      defaultValue={editingItem?.price}
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="block text-cafe-cream mb-2">Category *</label>
                    <select
                      name="categoryId"
                      required
                      defaultValue={editingItem?.categoryId}
                      className="input-field"
                    >
                      <option value="">Select category</option>
                      {categories.map(cat => (
                        <option key={cat.id} value={cat.id}>
                          {cat.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-cafe-cream mb-2">Image URL</label>
                  <input
                    type="url"
                    name="imageUrl"
                    defaultValue={editingItem?.imageUrl || ''}
                    className="input-field"
                  />
                </div>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      name="isVeg"
                      defaultChecked={editingItem?.isVeg}
                      className="w-4 h-4"
                    />
                    <span className="text-cafe-cream">Vegetarian</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      name="isAvailable"
                      defaultChecked={editingItem?.isAvailable !== false}
                      className="w-4 h-4"
                    />
                    <span className="text-cafe-cream">Available</span>
                  </label>
                </div>
                <div className="flex gap-2">
                  <button type="submit" className="btn-primary">
                    {editingItem ? 'Update' : 'Create'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowItemForm(false)
                      setEditingItem(null)
                    }}
                    className="btn-secondary"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {items.map(item => (
              <div key={item.id} className="card">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="font-bold text-cafe-cream">{item.name}</h4>
                    <p className="text-sm text-cafe-light">{item.category.name}</p>
                  </div>
                  <span className={`text-xs ${item.isVeg ? 'text-green-400' : 'text-red-400'}`}>
                    {item.isVeg ? 'VEG' : 'NON-VEG'}
                  </span>
                </div>
                <p className="text-cafe-gold font-bold mb-2">₹{item.price.toFixed(2)}</p>
                {item.description && (
                  <p className="text-sm text-cafe-light mb-2">{item.description}</p>
                )}
                <div className="flex gap-2 mt-4">
                  <button
                    onClick={() => {
                      setEditingItem(item)
                      setShowItemForm(true)
                    }}
                    className="btn-secondary text-sm flex-1"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeleteItem(item.id)}
                    className="btn-danger text-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'categories' && (
        <div className="space-y-4">
          {showCategoryForm && (
            <div className="card">
              <h3 className="text-xl font-bold text-cafe-gold mb-4">
                {editingCategory ? 'Edit Category' : 'Add New Category'}
              </h3>
              <form onSubmit={handleCategorySubmit} className="space-y-4">
                <div>
                  <label className="block text-cafe-cream mb-2">Name *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    defaultValue={editingCategory?.name}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-cafe-cream mb-2">Description</label>
                  <textarea
                    name="description"
                    defaultValue={editingCategory?.description || ''}
                    className="input-field"
                    rows={3}
                  />
                </div>
                <div>
                  <label className="block text-cafe-cream mb-2">Display Order</label>
                  <input
                    type="number"
                    name="displayOrder"
                    defaultValue={editingCategory?.displayOrder || 0}
                    className="input-field"
                  />
                </div>
                <div className="flex gap-2">
                  <button type="submit" className="btn-primary">
                    {editingCategory ? 'Update' : 'Create'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowCategoryForm(false)
                      setEditingCategory(null)
                    }}
                    className="btn-secondary"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map(category => (
              <div key={category.id} className="card">
                <h4 className="font-bold text-cafe-cream text-lg mb-2">
                  {category.name}
                </h4>
                {category.description && (
                  <p className="text-sm text-cafe-light mb-2">{category.description}</p>
                )}
                <p className="text-xs text-cafe-light mb-4">
                  Order: {category.displayOrder}
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setEditingCategory(category)
                      setShowCategoryForm(true)
                    }}
                    className="btn-secondary text-sm flex-1"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeleteCategory(category.id)}
                    className="btn-danger text-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

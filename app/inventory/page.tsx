"use client"

import { Package, AlertTriangle, TrendingUp, BarChart3, Search } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function InventoryPage() {
  const inventoryItems = [
    { name: "Organic Apples", category: "Groceries", stock: 245, minStock: 50, status: "In Stock", value: "₺12,250" },
    {
      name: "Samsung Galaxy S24",
      category: "Electronics",
      stock: 12,
      minStock: 20,
      status: "Low Stock",
      value: "₺9,60,000",
    },
    { name: "Nike Air Max", category: "Fashion", stock: 8, minStock: 15, status: "Critical", value: "₺80,000" },
    { name: "Coffee Beans", category: "Groceries", stock: 156, minStock: 30, status: "In Stock", value: "₺31,200" },
    {
      name: "Wireless Headphones",
      category: "Electronics",
      stock: 45,
      minStock: 25,
      status: "In Stock",
      value: "₺2,25,000",
    },
  ]

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Inventory Management</h1>
          <p className="text-muted-foreground">Monitor stock levels and manage inventory</p>
        </div>
        <div className="flex items-center space-x-4">
          <Button variant="outline">Import Stock</Button>
          <Button>Add New Item</Button>
        </div>
      </div>

      {/* Inventory KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Items</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2,847</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+125</span> new items this month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Low Stock Alerts</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">23</div>
            <p className="text-xs text-muted-foreground">Items below minimum threshold</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Inventory Value</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₺45,67,890</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+8.2%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Turnover Rate</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">6.8x</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+0.5x</span> improvement
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Inventory Items</CardTitle>
          <CardDescription>Search and manage your inventory</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search inventory..." className="pl-10" />
            </div>
            <Select defaultValue="all">
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="groceries">Groceries</SelectItem>
                <SelectItem value="electronics">Electronics</SelectItem>
                <SelectItem value="fashion">Fashion</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="all">
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="in-stock">In Stock</SelectItem>
                <SelectItem value="low-stock">Low Stock</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Inventory Table */}
          <div className="space-y-4">
            {inventoryItems.map((item, index) => (
              <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center">
                    <Package className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-medium">{item.name}</h3>
                    <p className="text-sm text-muted-foreground">{item.category}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-6">
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground">Stock</p>
                    <p className="font-medium">{item.stock}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground">Min Stock</p>
                    <p className="font-medium">{item.minStock}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground">Value</p>
                    <p className="font-medium">{item.value}</p>
                  </div>
                  <Badge
                    variant={
                      item.status === "Critical" ? "destructive" : item.status === "Low Stock" ? "secondary" : "default"
                    }
                  >
                    {item.status}
                  </Badge>
                  <Button variant="outline" size="sm">
                    Edit
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Category Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Groceries</CardTitle>
            <CardDescription>Fresh produce and food items</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm">Total Items</span>
                <span className="font-medium">1,245</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Low Stock</span>
                <span className="font-medium text-red-600">8</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Value</span>
                <span className="font-medium">₺18,45,200</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Electronics</CardTitle>
            <CardDescription>Gadgets and electronic devices</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm">Total Items</span>
                <span className="font-medium">856</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Low Stock</span>
                <span className="font-medium text-red-600">12</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Value</span>
                <span className="font-medium">₺22,15,450</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Fashion</CardTitle>
            <CardDescription>Clothing and accessories</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm">Total Items</span>
                <span className="font-medium">746</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Low Stock</span>
                <span className="font-medium text-red-600">3</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Value</span>
                <span className="font-medium">₺5,07,240</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

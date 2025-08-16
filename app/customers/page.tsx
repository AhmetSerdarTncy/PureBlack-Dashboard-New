"use client"

import { Users, UserPlus, Star, TrendingUp, Search, Mail, Phone } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export default function CustomersPage() {
  const customers = [
    {
      name: "Rajesh Kumar",
      email: "rajesh.kumar@email.com",
      phone: "+91 98765 43210",
      orders: 24,
      spent: "₹45,680",
      status: "VIP",
      lastOrder: "2 days ago",
      rating: 4.8,
    },
    {
      name: "Priya Sharma",
      email: "priya.sharma@email.com",
      phone: "+91 87654 32109",
      orders: 18,
      spent: "₹32,450",
      status: "Regular",
      lastOrder: "1 week ago",
      rating: 4.6,
    },
    {
      name: "Amit Singh",
      email: "amit.singh@email.com",
      phone: "+91 76543 21098",
      orders: 12,
      spent: "₹18,900",
      status: "Regular",
      lastOrder: "3 days ago",
      rating: 4.9,
    },
    {
      name: "Sneha Patel",
      email: "sneha.patel@email.com",
      phone: "+91 65432 10987",
      orders: 8,
      spent: "₹12,340",
      status: "New",
      lastOrder: "1 day ago",
      rating: 4.7,
    },
    {
      name: "Vikram Gupta",
      email: "vikram.gupta@email.com",
      phone: "+91 54321 09876",
      orders: 35,
      spent: "₹78,920",
      status: "VIP",
      lastOrder: "5 hours ago",
      rating: 4.9,
    },
  ]

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Customer Management</h1>
          <p className="text-muted-foreground">Manage customer relationships and insights</p>
        </div>
        <div className="flex items-center space-x-4">
          <Button variant="outline">Export Customers</Button>
          <Button>Add Customer</Button>
        </div>
      </div>

      {/* Customer KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Customers</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2,847</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+125</span> new this month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">New Customers</CardTitle>
            <UserPlus className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">125</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+18.2%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Customer Satisfaction</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.7/5</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+0.2</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Retention Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">85.2%</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+3.1%</span> from last month
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Customer Segments */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">VIP Customers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-purple-600">156</div>
            <p className="text-sm text-muted-foreground">High-value customers</p>
            <p className="text-xs text-muted-foreground mt-2">Avg. Spend: ₹65,000+</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Regular Customers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600">1,245</div>
            <p className="text-sm text-muted-foreground">Frequent shoppers</p>
            <p className="text-xs text-muted-foreground mt-2">Avg. Spend: ₹15,000-₹65,000</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">New Customers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">856</div>
            <p className="text-sm text-muted-foreground">Recent signups</p>
            <p className="text-xs text-muted-foreground mt-2">Avg. Spend: ₹5,000-₹15,000</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Inactive Customers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-orange-600">590</div>
            <p className="text-sm text-muted-foreground">No recent activity</p>
            <p className="text-xs text-muted-foreground mt-2">Last order: 90+ days</p>
          </CardContent>
        </Card>
      </div>

      {/* Customer List */}
      <Card>
        <CardHeader>
          <CardTitle>Customer Directory</CardTitle>
          <CardDescription>Manage and view customer information</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search customers..." className="pl-10" />
            </div>
            <Select defaultValue="all">
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Customers</SelectItem>
                <SelectItem value="vip">VIP Customers</SelectItem>
                <SelectItem value="regular">Regular Customers</SelectItem>
                <SelectItem value="new">New Customers</SelectItem>
                <SelectItem value="inactive">Inactive Customers</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="recent">
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="recent">Most Recent</SelectItem>
                <SelectItem value="orders">Most Orders</SelectItem>
                <SelectItem value="spent">Highest Spent</SelectItem>
                <SelectItem value="rating">Highest Rating</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-4">
            {customers.map((customer, index) => (
              <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center space-x-4">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={`/abstract-geometric-shapes.png?height=48&width=48&query=${customer.name}`} />
                    <AvatarFallback>
                      {customer.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-medium">{customer.name}</h3>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <Mail className="w-3 h-3" />
                        <span>{customer.email}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Phone className="w-3 h-3" />
                        <span>{customer.phone}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-6">
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground">Orders</p>
                    <p className="font-medium">{customer.orders}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground">Total Spent</p>
                    <p className="font-medium">{customer.spent}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground">Rating</p>
                    <div className="flex items-center space-x-1">
                      <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium">{customer.rating}</span>
                    </div>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground">Last Order</p>
                    <p className="font-medium">{customer.lastOrder}</p>
                  </div>
                  <Badge
                    variant={
                      customer.status === "VIP" ? "default" : customer.status === "Regular" ? "secondary" : "outline"
                    }
                  >
                    {customer.status}
                  </Badge>
                  <Button variant="outline" size="sm">
                    View Profile
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Customer Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Customer Acquisition</CardTitle>
            <CardDescription>How customers find your store</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm">Word of Mouth</span>
              <div className="flex items-center space-x-2">
                <div className="w-20 h-2 bg-muted rounded-full">
                  <div className="w-16 h-2 bg-blue-600 rounded-full"></div>
                </div>
                <span className="text-sm font-medium">42%</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Social Media</span>
              <div className="flex items-center space-x-2">
                <div className="w-20 h-2 bg-muted rounded-full">
                  <div className="w-12 h-2 bg-green-600 rounded-full"></div>
                </div>
                <span className="text-sm font-medium">28%</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Search Engines</span>
              <div className="flex items-center space-x-2">
                <div className="w-20 h-2 bg-muted rounded-full">
                  <div className="w-8 h-2 bg-purple-600 rounded-full"></div>
                </div>
                <span className="text-sm font-medium">18%</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Direct Visit</span>
              <div className="flex items-center space-x-2">
                <div className="w-20 h-2 bg-muted rounded-full">
                  <div className="w-4 h-2 bg-orange-600 rounded-full"></div>
                </div>
                <span className="text-sm font-medium">12%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Customer Lifetime Value</CardTitle>
            <CardDescription>Value distribution across customer segments</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm">VIP Customers (5%)</span>
              <Badge variant="default">₹85,000 avg LTV</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Regular Customers (44%)</span>
              <Badge variant="secondary">₹35,000 avg LTV</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">New Customers (30%)</span>
              <Badge variant="outline">₹8,500 avg LTV</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Inactive Customers (21%)</span>
              <Badge variant="secondary">₹2,200 avg LTV</Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

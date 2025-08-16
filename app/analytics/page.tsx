"use client"

import { TrendingUp, BarChart3, Activity, Users } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function AnalyticsPage() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Analytics Dashboard</h1>
          <p className="text-muted-foreground">Comprehensive business insights and metrics</p>
        </div>
        <div className="flex items-center space-x-4">
          <Select defaultValue="30d">
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">7 Days</SelectItem>
              <SelectItem value="30d">30 Days</SelectItem>
              <SelectItem value="90d">90 Days</SelectItem>
              <SelectItem value="1y">1 Year</SelectItem>
            </SelectContent>
          </Select>
          <Button>Generate Report</Button>
        </div>
      </div>

      {/* Analytics KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12.8%</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+2.1%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Session Duration</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4m 32s</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+18s</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Bounce Rate</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24.5%</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-red-600">+1.2%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Customer LTV</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹8,450</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+15.2%</span> from last month
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Traffic Sources */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Traffic Sources</CardTitle>
            <CardDescription>Where your customers are coming from</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm">Direct Traffic</span>
              <div className="flex items-center space-x-2">
                <div className="w-20 h-2 bg-muted rounded-full">
                  <div className="w-16 h-2 bg-blue-600 rounded-full"></div>
                </div>
                <span className="text-sm font-medium">45.2%</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Search Engines</span>
              <div className="flex items-center space-x-2">
                <div className="w-20 h-2 bg-muted rounded-full">
                  <div className="w-12 h-2 bg-green-600 rounded-full"></div>
                </div>
                <span className="text-sm font-medium">28.7%</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Social Media</span>
              <div className="flex items-center space-x-2">
                <div className="w-20 h-2 bg-muted rounded-full">
                  <div className="w-8 h-2 bg-purple-600 rounded-full"></div>
                </div>
                <span className="text-sm font-medium">18.1%</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Email Marketing</span>
              <div className="flex items-center space-x-2">
                <div className="w-20 h-2 bg-muted rounded-full">
                  <div className="w-4 h-2 bg-orange-600 rounded-full"></div>
                </div>
                <span className="text-sm font-medium">8.0%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Customer Behavior</CardTitle>
            <CardDescription>User engagement patterns</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm">Page Views per Session</span>
              <Badge variant="outline">3.2</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Return Visitor Rate</span>
              <Badge variant="default">68.5%</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Cart Abandonment Rate</span>
              <Badge variant="secondary">32.1%</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Mobile Traffic</span>
              <Badge variant="outline">72.3%</Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Product Performance */}
      <Card>
        <CardHeader>
          <CardTitle>Product Performance</CardTitle>
          <CardDescription>Top performing products and categories</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-4">
              <h3 className="font-medium">Top Products by Revenue</h3>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Samsung Galaxy S24</span>
                  <span className="text-sm font-medium">₹9,60,000</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">iPhone 15 Pro</span>
                  <span className="text-sm font-medium">₹8,45,000</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">MacBook Air M3</span>
                  <span className="text-sm font-medium">₹7,20,000</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Nike Air Max</span>
                  <span className="text-sm font-medium">₹2,40,000</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-medium">Top Products by Quantity</h3>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Organic Apples</span>
                  <span className="text-sm font-medium">1,245 units</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Coffee Beans</span>
                  <span className="text-sm font-medium">856 units</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Wireless Headphones</span>
                  <span className="text-sm font-medium">456 units</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Protein Bars</span>
                  <span className="text-sm font-medium">324 units</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-medium">Category Performance</h3>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Electronics</span>
                  <Badge variant="default">+18.5%</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Groceries</span>
                  <Badge variant="default">+12.3%</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Fashion</span>
                  <Badge variant="secondary">+8.7%</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Home & Garden</span>
                  <Badge variant="outline">+5.2%</Badge>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Geographic Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Geographic Distribution</CardTitle>
            <CardDescription>Orders by location</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm">Mumbai</span>
              <div className="flex items-center space-x-2">
                <div className="w-20 h-2 bg-muted rounded-full">
                  <div className="w-16 h-2 bg-blue-600 rounded-full"></div>
                </div>
                <span className="text-sm font-medium">35.2%</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Delhi</span>
              <div className="flex items-center space-x-2">
                <div className="w-20 h-2 bg-muted rounded-full">
                  <div className="w-12 h-2 bg-green-600 rounded-full"></div>
                </div>
                <span className="text-sm font-medium">22.8%</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Bangalore</span>
              <div className="flex items-center space-x-2">
                <div className="w-20 h-2 bg-muted rounded-full">
                  <div className="w-10 h-2 bg-purple-600 rounded-full"></div>
                </div>
                <span className="text-sm font-medium">18.5%</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Chennai</span>
              <div className="flex items-center space-x-2">
                <div className="w-20 h-2 bg-muted rounded-full">
                  <div className="w-6 h-2 bg-orange-600 rounded-full"></div>
                </div>
                <span className="text-sm font-medium">12.1%</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Others</span>
              <div className="flex items-center space-x-2">
                <div className="w-20 h-2 bg-muted rounded-full">
                  <div className="w-4 h-2 bg-red-600 rounded-full"></div>
                </div>
                <span className="text-sm font-medium">11.4%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Time-based Analytics</CardTitle>
            <CardDescription>Performance trends over time</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm">Peak Sales Day</span>
              <Badge variant="default">Saturday</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Peak Sales Hour</span>
              <Badge variant="default">7-8 PM</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Seasonal Trend</span>
              <Badge variant="outline">+25% (Winter)</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Monthly Growth</span>
              <Badge variant="default">+15.2%</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">YoY Growth</span>
              <Badge variant="default">+42.8%</Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

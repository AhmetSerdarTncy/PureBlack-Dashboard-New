"use client"

import { DollarSign, TrendingUp, TrendingDown, CreditCard, Wallet } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function FinancialPage() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Financial Overview</h1>
          <p className="text-muted-foreground">Track revenue, expenses, and profitability</p>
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

      {/* Financial KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₺12,45,680</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+18.2%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Net Profit</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₺3,54,200</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+12.5%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Operating Expenses</CardTitle>
            <TrendingDown className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₺8,91,480</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-red-600">+5.1%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Cash Flow</CardTitle>
            <Wallet className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₺2,15,340</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+8.7%</span> from last month
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Financial Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Revenue Breakdown</CardTitle>
            <CardDescription>Revenue by category this month</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm">Groceries</span>
              <div className="flex items-center space-x-2">
                <div className="w-20 h-2 bg-muted rounded-full">
                  <div className="w-16 h-2 bg-blue-600 rounded-full"></div>
                </div>
                <span className="text-sm font-medium">₺4,85,200</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Electronics</span>
              <div className="flex items-center space-x-2">
                <div className="w-20 h-2 bg-muted rounded-full">
                  <div className="w-12 h-2 bg-green-600 rounded-full"></div>
                </div>
                <span className="text-sm font-medium">₺3,21,450</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Fashion</span>
              <div className="flex items-center space-x-2">
                <div className="w-20 h-2 bg-muted rounded-full">
                  <div className="w-10 h-2 bg-purple-600 rounded-full"></div>
                </div>
                <span className="text-sm font-medium">₺2,68,900</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Home & Garden</span>
              <div className="flex items-center space-x-2">
                <div className="w-20 h-2 bg-muted rounded-full">
                  <div className="w-8 h-2 bg-orange-600 rounded-full"></div>
                </div>
                <span className="text-sm font-medium">₺1,70,130</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Expense Categories</CardTitle>
            <CardDescription>Operating expenses breakdown</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm">Procurement</span>
              <Badge variant="outline">₺5,45,200</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Staff Salaries</span>
              <Badge variant="outline">₺1,85,400</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Utilities</span>
              <Badge variant="outline">₺65,800</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Marketing</span>
              <Badge variant="outline">₺45,200</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Technology</span>
              <Badge variant="outline">₺35,680</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Other</span>
              <Badge variant="outline">₺14,200</Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Payment Methods */}
      <Card>
        <CardHeader>
          <CardTitle>Payment Methods Performance</CardTitle>
          <CardDescription>Revenue distribution by payment method</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="flex items-center space-x-3 p-4 border rounded-lg">
              <CreditCard className="h-8 w-8 text-blue-600" />
              <div>
                <p className="text-sm font-medium">Credit Cards</p>
                <p className="text-2xl font-bold">45%</p>
                <p className="text-xs text-muted-foreground">₺5,60,556</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-4 border rounded-lg">
              <Wallet className="h-8 w-8 text-green-600" />
              <div>
                <p className="text-sm font-medium">Digital Wallets</p>
                <p className="text-2xl font-bold">32%</p>
                <p className="text-xs text-muted-foreground">₺3,98,617</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-4 border rounded-lg">
              <DollarSign className="h-8 w-8 text-orange-600" />
              <div>
                <p className="text-sm font-medium">Cash</p>
                <p className="text-2xl font-bold">18%</p>
                <p className="text-xs text-muted-foreground">₺2,24,222</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-4 border rounded-lg">
              <CreditCard className="h-8 w-8 text-purple-600" />
              <div>
                <p className="text-sm font-medium">Bank Transfer</p>
                <p className="text-2xl font-bold">5%</p>
                <p className="text-xs text-muted-foreground">₺62,285</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}


"use client"

import { useState, useMemo } from "react"
import { Wallet, Plus, Trash2, ArrowUpCircle, ArrowDownCircle, DollarSign, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useCollection, useUser, useFirestore } from "@/firebase"
import { collection, addDoc, deleteDoc, doc, query, where, orderBy, serverTimestamp } from "firebase/firestore"
import { errorEmitter } from "@/firebase/error-emitter"
import { FirestorePermissionError } from "@/firebase/errors"

export default function BudgetPage() {
  const [budget, setBudget] = useState(50000)
  const { user } = useUser()
  const db = useFirestore()

  const expensesQuery = useMemo(() => {
    if (!db || !user) return null
    return query(
      collection(db, "expenses"),
      where("userId", "==", user.uid),
      orderBy("createdAt", "desc")
    )
  }, [db, user])

  const { data: expenses, loading } = useCollection(expensesQuery)

  const totalSpent = expenses?.reduce((acc, curr) => acc + curr.amount, 0) || 0
  const remaining = budget - totalSpent
  const spentPercent = budget > 0 ? Math.min((totalSpent / budget) * 100, 100) : 0

  const addExpense = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!user || !db) return
    
    const formData = new FormData(e.currentTarget)
    const expenseData = {
      userId: user.uid,
      name: formData.get("name") as string,
      amount: parseFloat(formData.get("amount") as string),
      category: formData.get("category") as any,
      createdAt: serverTimestamp(),
    }

    addDoc(collection(db, "expenses"), expenseData)
      .catch(async (err) => {
        const permsError = new FirestorePermissionError({
          path: "expenses",
          operation: "create",
          requestResourceData: expenseData,
        })
        errorEmitter.emit("permission-error", permsError)
      })
    
    e.currentTarget.reset()
  }

  const handleDeleteExpense = (expenseId: string) => {
    if (!db) return
    deleteDoc(doc(db, "expenses", expenseId))
      .catch(async () => {
        const permsError = new FirestorePermissionError({
          path: `expenses/${expenseId}`,
          operation: "delete",
        })
        errorEmitter.emit("permission-error", permsError)
      })
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-4xl font-bold tracking-tight text-foreground flex items-center gap-3">
          <Wallet className="h-10 w-10 text-primary" />
          India Trip Budget Tracker
        </h1>
        <p className="text-muted-foreground">Monitor your travel spending across Incredible India.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card className="glass-card border-none overflow-hidden bg-white shadow-sm">
            <CardHeader>
              <CardTitle className="text-foreground">Recent Expenses</CardTitle>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="flex justify-center py-10">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
              ) : (
                <div className="space-y-4">
                  {expenses?.map((expense) => (
                    <div key={expense.id} className="flex items-center justify-between p-4 rounded-xl bg-gray-50 border border-gray-100 hover:bg-gray-100 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                          <DollarSign className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{expense.name}</p>
                          <p className="text-xs text-muted-foreground">{expense.category}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-6">
                        <span className="font-bold text-lg text-foreground">₹{expense.amount.toFixed(2)}</span>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="text-muted-foreground hover:text-destructive"
                          onClick={() => handleDeleteExpense(expense.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                  {expenses?.length === 0 && (
                    <p className="text-center py-10 text-muted-foreground">No expenses recorded yet.</p>
                  )}
                </div>
              )}

              <form onSubmit={addExpense} className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="md:col-span-2 space-y-1">
                  <Input name="name" placeholder="Expense Name (e.g. Train ticket)" className="glass bg-white h-12" required />
                </div>
                <div className="space-y-1">
                  <Input name="amount" type="number" placeholder="Amount (₹)" className="glass bg-white h-12" required />
                </div>
                <div className="space-y-1">
                  <Select name="category" defaultValue="Other">
                    <SelectTrigger className="glass bg-white h-12">
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Accommodation">Accommodation</SelectItem>
                      <SelectItem value="Transportation">Transportation</SelectItem>
                      <SelectItem value="Dining">Dining</SelectItem>
                      <SelectItem value="Activities">Activities</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button type="submit" disabled={!user} className="md:col-span-4 h-12 neon-glow bg-primary text-white font-bold">
                  <Plus className="h-5 w-5 mr-2" /> Add Expense
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="glass-card border-none bg-gradient-to-br from-primary/5 to-accent/5 shadow-sm">
            <CardHeader>
              <CardTitle className="text-xl text-foreground">Financial Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between items-end">
                  <Label className="text-muted-foreground">Total Budget (₹)</Label>
                  <Input 
                    type="number" 
                    value={budget} 
                    onChange={(e) => setBudget(parseFloat(e.target.value) || 0)}
                    className="w-24 h-8 bg-white border-gray-200 text-right font-bold text-foreground"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-white border border-gray-100 shadow-sm space-y-1">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <ArrowDownCircle className="h-3 w-3 text-primary" /> Spent
                  </div>
                  <p className="text-xl font-bold text-foreground">₹{totalSpent}</p>
                </div>
                <div className="p-4 rounded-xl bg-white border border-gray-100 shadow-sm space-y-1">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <ArrowUpCircle className="h-3 w-3 text-accent" /> Left
                  </div>
                  <p className={`text-xl font-bold ${remaining < 0 ? 'text-destructive' : 'text-foreground'}`}>
                    ₹{remaining}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Usage</span>
                  <span className="font-bold text-foreground">{spentPercent.toFixed(1)}%</span>
                </div>
                <Progress value={spentPercent} className="h-3 bg-gray-100" />
              </div>

              <div className="pt-4 space-y-3">
                <h4 className="text-xs font-bold text-primary uppercase tracking-widest">Spending Profile</h4>
                {["Accommodation", "Transportation", "Dining", "Activities", "Other"].map((cat) => {
                  const catTotal = expenses?.filter(e => e.category === cat).reduce((a, c) => a + c.amount, 0) || 0
                  if (catTotal === 0) return null
                  const percent = (catTotal / totalSpent) * 100
                  return (
                    <div key={cat} className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-muted-foreground">{cat}</span>
                        <span className="text-foreground font-medium">₹{catTotal}</span>
                      </div>
                      <div className="h-1 w-full bg-gray-100 rounded-full">
                        <div className="h-full bg-primary/60 rounded-full" style={{ width: `${percent}%` }} />
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

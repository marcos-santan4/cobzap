'use client'

import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Plus, MessageSquare, Trash2, Edit } from 'lucide-react'
import api from '@/lib/api'

export default function MessagesPage() {
  const queryClient = useQueryClient()
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    message: '',
    daysAfterDue: '',
    minDays: '',
    maxDays: '',
    useImage: true,
  })

  const { data: templates, isLoading } = useQuery({
    queryKey: ['message-templates'],
    queryFn: async () => {
      const response = await api.get('/messages')
      return response.data
    },
  })

  const createMutation = useMutation({
    mutationFn: async (data: any) => {
      if (editingId) {
        const response = await api.patch(`/messages/${editingId}`, data)
        return response.data
      } else {
        const response = await api.post('/messages', data)
        return response.data
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['message-templates'] })
      resetForm()
    },
  })

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/messages/${id}`)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['message-templates'] })
    },
  })

  const resetForm = () => {
    setShowForm(false)
    setEditingId(null)
    setFormData({
      name: '',
      message: '',
      daysAfterDue: '',
      minDays: '',
      maxDays: '',
      useImage: true,
    })
  }

  const handleEdit = (template: any) => {
    setEditingId(template.id)
    setFormData({
      name: template.name,
      message: template.message,
      daysAfterDue: template.daysAfterDue?.toString() || '',
      minDays: template.minDays?.toString() || '',
      maxDays: template.maxDays?.toString() || '',
      useImage: template.useImage,
    })
    setShowForm(true)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const data: any = {
      name: formData.name,
      message: formData.message,
      useImage: formData.useImage,
    }

    if (formData.daysAfterDue) {
      data.daysAfterDue = parseInt(formData.daysAfterDue)
    }

    if (formData.minDays && formData.maxDays) {
      data.minDays = parseInt(formData.minDays)
      data.maxDays = parseInt(formData.maxDays)
    }

    createMutation.mutate(data)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Templates de Mensagens</h2>
          <p className="text-gray-500 mt-1">Crie mensagens personalizadas para diferentes situações</p>
        </div>
        <Button onClick={() => setShowForm(!showForm)}>
          <Plus className="mr-2 h-4 w-4" />
          Novo Template
        </Button>
      </div>

      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle>{editingId ? 'Editar' : 'Novo'} Template de Mensagem</CardTitle>
            <CardDescription>
              Use variáveis: {'{nome}'}, {'{nota}'}, {'{valor}'}, {'{vencimento}'}, {'{dias}'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nome do Template</Label>
                <Input
                  id="name"
                  placeholder="Lembrete 5 dias antes"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Mensagem</Label>
                <textarea
                  id="message"
                  className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  placeholder="Olá {nome}, sua nota {nota} no valor de R$ {valor} vence em {dias} dias."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="daysAfterDue">Dias Específicos</Label>
                  <Input
                    id="daysAfterDue"
                    type="number"
                    placeholder="0 (negativo = antes)"
                    value={formData.daysAfterDue}
                    onChange={(e) => setFormData({ ...formData, daysAfterDue: e.target.value })}
                  />
                  <p className="text-xs text-gray-500">-5 = 5 dias antes</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="minDays">Mínimo (Faixa)</Label>
                  <Input
                    id="minDays"
                    type="number"
                    placeholder="6"
                    value={formData.minDays}
                    onChange={(e) => setFormData({ ...formData, minDays: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="maxDays">Máximo (Faixa)</Label>
                  <Input
                    id="maxDays"
                    type="number"
                    placeholder="9"
                    value={formData.maxDays}
                    onChange={(e) => setFormData({ ...formData, maxDays: e.target.value })}
                  />
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="useImage"
                  checked={formData.useImage}
                  onChange={(e) => setFormData({ ...formData, useImage: e.target.checked })}
                  className="rounded border-gray-300"
                />
                <Label htmlFor="useImage">Incluir imagem na mensagem</Label>
              </div>

              <div className="flex gap-2">
                <Button type="submit" disabled={createMutation.isPending}>
                  {createMutation.isPending ? 'Salvando...' : editingId ? 'Atualizar' : 'Criar'}
                </Button>
                <Button type="button" variant="outline" onClick={resetForm}>
                  Cancelar
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {isLoading ? (
          <p>Carregando...</p>
        ) : !templates || templates.length === 0 ? (
          <Card className="col-span-full">
            <CardContent className="flex flex-col items-center justify-center py-10">
              <MessageSquare className="h-12 w-12 text-gray-400 mb-4" />
              <p className="text-gray-500">Nenhum template configurado</p>
              <p className="text-sm text-gray-400">Clique em "Novo Template" para começar</p>
            </CardContent>
          </Card>
        ) : (
          templates.map((template: any) => (
            <Card key={template.id}>
              <CardHeader>
                <CardTitle className="text-lg flex items-center justify-between">
                  {template.name}
                  <div className="flex gap-2">
                    <Button size="sm" variant="ghost" onClick={() => handleEdit(template)}>
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => {
                        if (confirm('Tem certeza que deseja deletar?')) {
                          deleteMutation.mutate(template.id)
                        }
                      }}
                    >
                      <Trash2 className="h-4 w-4 text-red-600" />
                    </Button>
                  </div>
                </CardTitle>
                <CardDescription>
                  {template.daysAfterDue !== null && `Dias: ${template.daysAfterDue}`}
                  {template.minDays !== null && template.maxDays !== null && 
                    `Faixa: ${template.minDays}-${template.maxDays} dias`}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-gray-50 p-3 rounded text-sm whitespace-pre-wrap">
                  {template.message}
                </div>
                <div className="flex items-center gap-2 mt-3">
                  <span className={`text-xs px-2 py-1 rounded ${
                    template.useImage ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                  }`}>
                    {template.useImage ? 'Com imagem' : 'Sem imagem'}
                  </span>
                  <span className={`text-xs px-2 py-1 rounded ${
                    template.isActive ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'
                  }`}>
                    {template.isActive ? 'Ativo' : 'Inativo'}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}




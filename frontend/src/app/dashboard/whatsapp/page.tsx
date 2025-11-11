'use client'

import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Plus, Smartphone, Power, QrCode, Trash2 } from 'lucide-react'
import api from '@/lib/api'

export default function WhatsAppPage() {
  const queryClient = useQueryClient()
  const [showForm, setShowForm] = useState(false)
  const [showQr, setShowQr] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    phoneNumber: '',
    sendInterval: '10000',
  })

  const { data: instances, isLoading } = useQuery({
    queryKey: ['whatsapp-instances'],
    queryFn: async () => {
      const response = await api.get('/whatsapp')
      return response.data
    },
  })

  const createMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await api.post('/whatsapp', data)
      return response.data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['whatsapp-instances'] })
      setShowForm(false)
      setFormData({ name: '', phoneNumber: '', sendInterval: '10000' })
    },
  })

  const connectMutation = useMutation({
    mutationFn: async (id: string) => {
      await api.post(`/whatsapp/${id}/connect`)
    },
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ['whatsapp-instances'] })
      // Mostra QR Code
      setTimeout(() => getQrCode(id), 2000)
    },
  })

  const disconnectMutation = useMutation({
    mutationFn: async (id: string) => {
      await api.post(`/whatsapp/${id}/disconnect`)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['whatsapp-instances'] })
      setShowQr(null)
    },
  })

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/whatsapp/${id}`)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['whatsapp-instances'] })
    },
  })

  const getQrCode = async (id: string) => {
    try {
      const response = await api.get(`/whatsapp/${id}/qrcode`)
      if (response.data.qrCode) {
        setShowQr(response.data.qrCode)
      }
    } catch (error) {
      console.error('Erro ao buscar QR Code:', error)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    createMutation.mutate({
      ...formData,
      sendInterval: parseInt(formData.sendInterval),
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">WhatsApp</h2>
          <p className="text-gray-500 mt-1">Gerencie suas instâncias WhatsApp</p>
        </div>
        <Button onClick={() => setShowForm(!showForm)}>
          <Plus className="mr-2 h-4 w-4" />
          Nova Instância
        </Button>
      </div>

      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle>Nova Instância WhatsApp</CardTitle>
            <CardDescription>Configure uma nova conexão WhatsApp</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nome</Label>
                  <Input
                    id="name"
                    placeholder="WhatsApp Principal"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phoneNumber">Número</Label>
                  <Input
                    id="phoneNumber"
                    placeholder="5511999999999"
                    value={formData.phoneNumber}
                    onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="sendInterval">Intervalo de Envio (ms)</Label>
                <Input
                  id="sendInterval"
                  type="number"
                  placeholder="10000"
                  value={formData.sendInterval}
                  onChange={(e) => setFormData({ ...formData, sendInterval: e.target.value })}
                  required
                />
                <p className="text-xs text-gray-500">1000 ms = 1 segundo</p>
              </div>
              <div className="flex gap-2">
                <Button type="submit" disabled={createMutation.isPending}>
                  {createMutation.isPending ? 'Criando...' : 'Criar'}
                </Button>
                <Button type="button" variant="outline" onClick={() => setShowForm(false)}>
                  Cancelar
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {showQr && (
        <Card className="border-primary">
          <CardHeader>
            <CardTitle className="flex items-center">
              <QrCode className="mr-2 h-5 w-5" />
              QR Code para Conexão
            </CardTitle>
            <CardDescription>Escaneie este código com seu WhatsApp</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center">
            <img src={showQr} alt="QR Code" className="w-64 h-64 border-2 border-primary rounded" />
            <Button variant="outline" className="mt-4" onClick={() => setShowQr(null)}>
              Fechar
            </Button>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {isLoading ? (
          <p>Carregando...</p>
        ) : !instances || instances.length === 0 ? (
          <Card className="col-span-full">
            <CardContent className="flex flex-col items-center justify-center py-10">
              <Smartphone className="h-12 w-12 text-gray-400 mb-4" />
              <p className="text-gray-500">Nenhuma instância configurada</p>
              <p className="text-sm text-gray-400">Clique em "Nova Instância" para começar</p>
            </CardContent>
          </Card>
        ) : (
          instances.map((instance: any) => (
            <Card key={instance.id}>
              <CardHeader>
                <CardTitle className="text-lg">{instance.name}</CardTitle>
                <CardDescription>{instance.phoneNumber}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Status:</span>
                  <span className={`text-xs px-2 py-1 rounded font-medium ${
                    instance.status === 'connected' 
                      ? 'bg-green-100 text-green-800' 
                      : instance.status === 'connecting'
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {instance.status}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Intervalo:</span>
                  <span className="text-sm font-medium">{instance.sendInterval / 1000}s</span>
                </div>
                <div className="flex gap-2 pt-2">
                  {instance.status === 'connected' ? (
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1"
                      onClick={() => disconnectMutation.mutate(instance.id)}
                    >
                      <Power className="mr-2 h-3 w-3" />
                      Desconectar
                    </Button>
                  ) : (
                    <Button
                      size="sm"
                      className="flex-1"
                      onClick={() => connectMutation.mutate(instance.id)}
                    >
                      <Power className="mr-2 h-3 w-3" />
                      Conectar
                    </Button>
                  )}
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => {
                      if (confirm('Tem certeza que deseja deletar?')) {
                        deleteMutation.mutate(instance.id)
                      }
                    }}
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}




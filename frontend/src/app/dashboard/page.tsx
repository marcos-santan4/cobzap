'use client'

import { useQuery } from '@tanstack/react-query'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { MessageSquare, Send, AlertCircle, CheckCircle } from 'lucide-react'
import api from '@/lib/api'

export default function DashboardPage() {
  const { data: whatsappInstances } = useQuery({
    queryKey: ['whatsapp-instances'],
    queryFn: async () => {
      const response = await api.get('/whatsapp')
      return response.data
    },
  })

  const { data: campaigns } = useQuery({
    queryKey: ['campaigns'],
    queryFn: async () => {
      const response = await api.get('/campaigns')
      return response.data
    },
  })

  const { data: customers } = useQuery({
    queryKey: ['customers-count'],
    queryFn: async () => {
      const response = await api.get('/customers/count')
      return response.data
    },
  })

  const connectedInstances = whatsappInstances?.filter((i: any) => i.status === 'connected').length || 0
  const totalSent = campaigns?.reduce((acc: number, c: any) => acc + c.totalSent, 0) || 0
  const totalErrors = campaigns?.reduce((acc: number, c: any) => acc + c.totalErrors, 0) || 0
  const activeCampaigns = campaigns?.filter((c: any) => c.status === 'running').length || 0
  const totalCustomers = customers?.total || 0

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Dashboard</h2>
        <p className="text-gray-500 mt-1">Visão geral do sistema</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">WhatsApp Conectados</CardTitle>
            <MessageSquare className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{connectedInstances}</div>
            <p className="text-xs text-muted-foreground">
              {whatsappInstances?.length || 0} total
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Clientes Cadastrados</CardTitle>
            <CheckCircle className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalCustomers}</div>
            <p className="text-xs text-muted-foreground">
              Base de clientes
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Mensagens Enviadas</CardTitle>
            <Send className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalSent}</div>
            <p className="text-xs text-muted-foreground">
              Total de mensagens
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Campanhas Ativas</CardTitle>
            <AlertCircle className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeCampaigns}</div>
            <p className="text-xs text-muted-foreground">
              Em execução
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Instâncias WhatsApp</CardTitle>
            <CardDescription>Status das suas conexões</CardDescription>
          </CardHeader>
          <CardContent>
            {!whatsappInstances || whatsappInstances.length === 0 ? (
              <p className="text-sm text-gray-500">Nenhuma instância configurada</p>
            ) : (
              <div className="space-y-2">
                {whatsappInstances.slice(0, 5).map((instance: any) => (
                  <div key={instance.id} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                    <div>
                      <p className="text-sm font-medium">{instance.name}</p>
                      <p className="text-xs text-gray-500">{instance.phoneNumber}</p>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded ${
                      instance.status === 'connected' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {instance.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Campanhas Recentes</CardTitle>
            <CardDescription>Últimas campanhas criadas</CardDescription>
          </CardHeader>
          <CardContent>
            {!campaigns || campaigns.length === 0 ? (
              <p className="text-sm text-gray-500">Nenhuma campanha criada</p>
            ) : (
              <div className="space-y-2">
                {campaigns.slice(0, 5).map((campaign: any) => (
                  <div key={campaign.id} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                    <div>
                      <p className="text-sm font-medium">{campaign.name}</p>
                      <p className="text-xs text-gray-500">{campaign.totalSent} enviadas</p>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded ${
                      campaign.status === 'running' 
                        ? 'bg-blue-100 text-blue-800' 
                        : campaign.status === 'completed'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {campaign.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}



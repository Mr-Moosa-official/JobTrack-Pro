"use client"

import { useState } from "react"
import { AppHeader } from "@/components/app-header"
import { ApplicationDashboard } from "@/components/application-dashboard"
import { AddApplicationDialog } from "@/components/add-application-dialog"
import type { Application, Status } from "@/lib/types"

const initialApplications: Application[] = [
    { id: '1', company: 'TechCorp', role: 'Frontend Developer', dateApplied: new Date('2024-07-15T00:00:00.000Z'), status: 'Interview' },
    { id: '2', company: 'Innovate LLC', role: 'Full Stack Engineer', dateApplied: new Date('2024-07-10T00:00:00.000Z'), status: 'Applied' },
    { id: '3', company: 'Data Systems', role: 'Backend Developer', dateApplied: new Date('2024-06-28T00:00:00.000Z'), status: 'Rejected' },
    { id: '4', company: 'Creative Inc.', role: 'UI/UX Designer', dateApplied: new Date('2024-07-05T00:00:00.000Z'), status: 'Offer' },
    { id: '5', company: 'Web Weavers', role: 'React Developer', dateApplied: new Date('2024-07-18T00:00:00.000Z'), status: 'Phone Screen' },
];


export default function Home() {
  const [applications, setApplications] = useState<Application[]>(initialApplications)

  const handleAddApplication = (newApplication: Omit<Application, 'id' | 'status'>) => {
    setApplications(prev => [
      { 
        ...newApplication, 
        id: new Date().getTime().toString(),
        status: 'Applied' 
      },
      ...prev,
    ])
  }

  const handleUpdateStatus = (applicationId: string, status: Status) => {
    setApplications(prev => 
      prev.map(app => 
        app.id === applicationId ? { ...app, status } : app
      )
    )
  }

  const handleDeleteApplication = (applicationId: string) => {
    setApplications(prev => prev.filter(app => app.id !== applicationId));
  }

  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8 container mx-auto">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold text-foreground">
            Dashboard
          </h1>
          <AddApplicationDialog onAddApplication={handleAddApplication} />
        </div>
        <ApplicationDashboard 
          applications={applications} 
          onUpdateStatus={handleUpdateStatus}
          onDeleteApplication={handleDeleteApplication}
        />
      </main>
    </div>
  )
}

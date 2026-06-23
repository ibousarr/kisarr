import { createFileRoute } from '@tanstack/react-router'
import { authMiddleware } from '@/lib/middleware'

import { AppSidebar } from "@/components/app-sidebar"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Separator } from "@/components/ui/separator"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"

export const Route = createFileRoute('/dashboard/')({
  component: RouteComponent,
  server: {
    middleware: [authMiddleware],
  },
  loader: async () => {
    // Simulate a delay for loading data
    await new Promise((resolve) => setTimeout(resolve, 1000))
    const dataItems = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5').then((res) => res.json())
    return dataItems
  }
})

function RouteComponent() {


  const dataItems = Route.useLoaderData()

  return (

    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator
            orientation="vertical"
            className="mr-2 data-[orientation=vertical]:h-4"
          />

          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem className="hidden md:block">
                <BreadcrumbLink href="#">Build Your Application</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="hidden md:block" />
              <BreadcrumbItem>
                <BreadcrumbPage className="data-[state=active]:font-bold flex items-center gap-20">
                  Dashboard {dataItems?.length > 0 && <span className="ml-2 rounded-full bg-blue-800 px-2 py-0.5 text-xs text-white">{dataItems.length} {dataItems.length === 1 ? 'Article' : 'Articles'}</span>}
                </BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4">
          <div className="grid auto-rows-min gap-4 md:grid-cols-3">

            {
              dataItems?.length > 0 ? (
                dataItems.map((item: any) => (
                  <div key={item.id} className="rounded-xl bg-muted/50 p-4 shadow-md transition hover:scale-[1.01] hover:bg-muted/70 mt-1space-y-2">
                    <h2 className="text-lg font-semibold p-1">
                      {
                        item.title.length > 30 ? (
                          <span>{item.title.substring(0, 30)} ...</span>
                        ) : (
                          <span>{item.title}</span>
                        )
                      }
                    </h2>
                    <p className="text-muted-foreground">
                      {item.body.substring(0, 100)}...
                    </p>
                  </div>
                ))
              ) : (
                <div className="col-span-3 flex justify-center items-center">

                  <div className="h-8 w-8 animate-spin rounded-full border-4 border-t-transparent border-primary" />

                </div>
              )
            }


          </div>
          <h1 className='text-4xl text-white'>Ibou Sarr</h1>
          <div className="min-h-screen flex-1 rounded-xl bg-muted/50 md:min-h-min" />
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}

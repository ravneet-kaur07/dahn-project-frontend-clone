import ProtectedRoute from "@/components/auth/protectedRoutes";
import DashboardNavbar from "@/components/navbar/dashboardNav";


export default function DashBoardLayout({children}){
    return(
        <ProtectedRoute>
            <div className="flex min-h-screen">
                <DashboardNavbar className="h-screen flex-shrink-0"/>
                <main className="flex-1 p-6 bg-gray-100 overflow-y-auto">
                    {children}
                </main>
            </div>
        </ProtectedRoute>
    )
}
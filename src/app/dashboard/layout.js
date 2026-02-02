import ProtectedRoute from "@/components/auth/protectedRoutes";
import DashboardNavbar from "@/components/navbar/dashboardNav";


export default function DashBoardLayout({children}){
    return(
        <ProtectedRoute>
            <DashboardNavbar/>
            {children}
        </ProtectedRoute>
    )
}
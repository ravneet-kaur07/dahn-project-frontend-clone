import ProtectedRoute from "@/components/auth/protectedRoutes";


export default function DashBoardLayout({children}){
    return(
        <ProtectedRoute>
            {children}
        </ProtectedRoute>
    )
}
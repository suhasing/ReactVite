import { useEffect, useState } from 'react'
import apiService from './Service/apiService'
import { AllCommunityModule, themeQuartz, type ColDef } from 'ag-grid-community'
import { AgGridProvider, AgGridReact } from 'ag-grid-react'
import ResponsiveAppBar from './Header/AppBar'
type Product = {
    title: string
    description: string
    price: number
    category: string
    Action: string
}

const Dashboard = () => {
    const [rowData, setRowData] = useState<Product[]>([])
    const columnDefs: ColDef<Product>[] = [
        { field: 'title' },
        { field: 'description' },
        { field: 'price' },
        { field: 'category' },
        { field: 'Action', cellRenderer: EditActionRenderer}
    ]
    const defaultColDef = {
        flex: 1,
        minWidth: 150,
        sortable: true,
        filter: true,
        resizable: true,
    }

    useEffect(() => {
        apiService.getData('https://dummyjson.com/products').then((data: any) => {
            setRowData(data.products);
            console.log('Data fetched from API:', data.products);
        }).catch((error: Error) => {
            console.error('Error fetching data:', error);
        });
    }, [])


    return (
        <>
        <ResponsiveAppBar />
        <div className="container mt-4">
            <h1>Dashboard</h1>
            <p>Welcome to the dashboard!</p>
            <AgGridProvider modules={[AllCommunityModule]}>
                <div style={{ width: '100%', height: 500 }}>
                    <AgGridReact
                        theme={themeQuartz}
                        rowData={rowData}
                        columnDefs={columnDefs}
                        defaultColDef={defaultColDef}
                    />
                </div>
            </AgGridProvider>
        </div>
        </>
    )
}

const EditActionRenderer = (props: any) => {
    const handleEdit = () => {
        alert(`Editing product: ${props.data.title}`);
    }
    return (
        <button onClick={handleEdit}>Edit</button>
    )
}
export default Dashboard
export { EditActionRenderer }

import { Routes, Route } from 'react-router'
import { useState } from 'react'
import AppLayout from './components/layout/AppLayout'
import Dashboard from './pages/Dashboard'
import StokMasuk from './pages/StokMasuk'
import StokKeluar from './pages/StokKeluar'
import BahanBaku from './pages/BahanBaku'
import TambahBahanBaku from './pages/TambahBahanBaku'
import EditBahanBaku from './pages/EditBahanBaku'
import DetailBahanBaku from './pages/DetailBahanBaku'
import RiwayatTransaksi from './pages/RiwayatTransaksi'
import DetailTransaksi from './pages/DetailTransaksi'
import { initialMaterials } from './data/materials'
import { ToastProvider } from './components/ui/ToastProvider'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/auth/ProtectedRoute'
import Login from './pages/Login'

function Placeholder({ title }) {
  return (
    <div>
      <h1 className="text-2xl font-bold text-text-main">
        {title}
      </h1>
      <p className="mt-2 text-sm text-text-muted">
        Halaman sedang dalam tahap pengembangan.
      </p>
    </div>
  )
}

function App() {
  const [materials, setMaterials] = useState(initialMaterials)
  const [stockTransactions, setStockTransactions] = useState([])

  return (
    <AuthProvider>
      <ToastProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
          <Route
            path="/"
            element={<Dashboard materials={materials} stockTransactions={stockTransactions} />}
          />

          <Route
            path="/bahan-baku"
            element={
              <BahanBaku
                materials={materials}
                setMaterials={setMaterials}
              />
            }
          />

          <Route
            path="/bahan-baku/tambah"
            element={<TambahBahanBaku materials={materials} setMaterials={setMaterials} />}
          />
          <Route
            path="/bahan-baku/:materialId/edit"
            element={<EditBahanBaku materials={materials} setMaterials={setMaterials} />}
          />
          <Route
            path="/bahan-baku/:materialId"
            element={<DetailBahanBaku materials={materials} stockTransactions={stockTransactions} />}
          />

          <Route
            path="/stok-masuk"
            element={
              <StokMasuk
                materials={materials}
                setMaterials={setMaterials}
                stockTransactions={stockTransactions}
                setStockTransactions={setStockTransactions}
              />
            }
          />

          <Route
            path="/stok-keluar"
            element={
              <StokKeluar
                materials={materials}
                setMaterials={setMaterials}
                stockTransactions={stockTransactions}
                setStockTransactions={setStockTransactions}
              />
            }
          />

          <Route
            path="/riwayat-transaksi"
            element={<RiwayatTransaksi stockTransactions={stockTransactions} />}
          />
          <Route
            path="/riwayat-transaksi/:id"
            element={<DetailTransaksi stockTransactions={stockTransactions} />}
          />

          <Route
            path="/ai-assistant"
            element={<Placeholder title="AI Stock Assistant" />}
          />
          </Route>
        </Routes>
      </ToastProvider>
    </AuthProvider>
  )
}

export default App

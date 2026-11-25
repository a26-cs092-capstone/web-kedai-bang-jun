import MaterialForm from '../components/materials/MaterialForm'

function TambahBahanBaku({ materials, setMaterials }) {
  return (
    <MaterialForm
      mode="add"
      materials={materials}
      setMaterials={setMaterials}
    />
  )
}

export default TambahBahanBaku

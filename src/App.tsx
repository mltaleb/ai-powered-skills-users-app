import { useState, useEffect, useCallback } from "react"
import { UtilisateursService } from "./Services/UtilisateursService"
import { UserGallery } from "./components/UserGallery"
import { SkillsModal } from "./components/SkillsModal"
import "./App.css"
import type { Utilisateurs } from "./Models/UtilisateursModel"
import {
  FluentProvider,
  Input,
  Spinner,
  webLightTheme,
} from "@fluentui/react-components"

function App() {
  const [allUsers, setAllUsers] = useState<Utilisateurs[]>([])
  const [filteredUsers, setFilteredUsers] = useState<Utilisateurs[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [editingUser, setEditingUser] = useState<Utilisateurs | null>(null)

  const fetchData = useCallback(async () => {
    setIsLoading(true)
    try {
      const response = await UtilisateursService.getAll()
      if (response && response.data) {
        setAllUsers(response.data)
        setFilteredUsers(response.data)
      }
    } catch (e: any) {
      setError(`Failed to load data: ${e.message}`)
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const searchTerm = e.target.value.toLowerCase()
    if (!searchTerm) {
      setFilteredUsers(allUsers)
      return
    }
    const filtered = allUsers.filter(
      user =>
        user.Title?.toLowerCase().includes(searchTerm) ||
        user.Skills?.toLowerCase().includes(searchTerm)
    )
    setFilteredUsers(filtered)
  }

  const handleSaveAndRefresh = () => {
    setEditingUser(null)
    fetchData()
  }
  const renderContent = () => {
    if (isLoading) {
      return <Spinner label="Loading users..." size="huge" />
    }
    if (error) {
      return <div style={{ color: "red" }}>Error: {error}</div>
    }
    return <UserGallery users={filteredUsers} onEditSkills={setEditingUser} />
  }
  return (
    <FluentProvider theme={webLightTheme}>
      <div className="app-layout">
        <div className="app-header">
          <h1>AI-Powered Skills Directory</h1>
          <Input
            placeholder="Search by name, email, or skill..."
            onChange={handleSearch}
            style={{ width: "100%", maxWidth: "700px" }}
          />
        </div>

        <div className="content-area">{renderContent()}</div>

        <SkillsModal
          user={editingUser}
          onClose={() => setEditingUser(null)}
          onSave={handleSaveAndRefresh}
        />
      </div>
    </FluentProvider>
  )
}

export default App

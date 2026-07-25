import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Lock, LogOut, Plus, Trash2, Image as ImageIcon } from "lucide-react"
import { useProjects } from "../../hooks/use-projects"
import { Button } from "../ui/button"
import { Input, Label, Textarea } from "../ui/forms"
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"
import { Badge } from "../ui/badge"

const ADMIN_PASSCODE = "1234"

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => sessionStorage.getItem('admin_auth') === 'true')
  const [passcode, setPasscode] = useState("")
  const [error, setError] = useState("")
  
  const { projects, addProject, deleteProject } = useProjects()
  const navigate = useNavigate()
  
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    longDescription: "",
    imageUrl: "",
    tags: "",
    demoUrl: "",
    githubUrl: ""
  })
  const [previewImage, setPreviewImage] = useState("")

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (passcode === ADMIN_PASSCODE) {
      setIsAuthenticated(true)
      sessionStorage.setItem('admin_auth', 'true')
      setError("")
    } else {
      setError("Invalid passcode")
    }
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    sessionStorage.removeItem('admin_auth')
    setPasscode("")
    navigate("/")
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value
    setFormData({...formData, imageUrl: val})
    setPreviewImage(val)
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        const base64String = reader.result as string
        setFormData({...formData, imageUrl: base64String})
        setPreviewImage(base64String)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    addProject({
      title: formData.title,
      description: formData.description,
      longDescription: formData.longDescription,
      imageUrl: formData.imageUrl,
      tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
      demoUrl: formData.demoUrl,
      githubUrl: formData.githubUrl
    })
    
    setFormData({
      title: "", description: "", longDescription: "", imageUrl: "", tags: "", demoUrl: "", githubUrl: ""
    })
    setPreviewImage("")
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-2xl text-center flex items-center justify-center gap-2">
              <Lock className="w-5 h-5" /> Admin Access
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="passcode">Enter Passcode (hint: 12345)</Label>
                <Input 
                  id="passcode" 
                  type="password" 
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder="•••••"
                />
              </div>
              {error && <p className="text-sm text-destructive">{error}</p>}
              <Button type="submit" className="w-full">Login</Button>
              <Button type="button" variant="ghost" className="w-full" onClick={() => navigate("/")}>
                Back to Portfolio
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <Button variant="outline" onClick={handleLogout}>
            <LogOut className="w-4 h-4 mr-2" /> Logout
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Add New Project</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label>Title</Label>
                  <Input required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
                </div>
                
                <div className="space-y-2">
                  <Label>Short Description</Label>
                  <Input required value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
                </div>
                
                <div className="space-y-2">
                  <Label>Long Description</Label>
                  <Textarea value={formData.longDescription} onChange={e => setFormData({...formData, longDescription: e.target.value})} />
                </div>
                
                <div className="space-y-4 p-4 border rounded-lg bg-card/50">
                  <Label>Project Image</Label>
                  <div className="flex gap-4">
                    <div className="flex-1 space-y-2">
                      <Input placeholder="Image URL" value={formData.imageUrl} onChange={handleImageChange} />
                      <div className="text-center text-sm text-muted-foreground">OR</div>
                      <Input type="file" accept="image/*" onChange={handleFileUpload} className="cursor-pointer" />
                    </div>
                    {previewImage ? (
                      <div className="w-24 h-24 rounded-md overflow-hidden bg-muted border">
                        <img src={previewImage} alt="Preview" className="w-full h-full object-cover" />
                      </div>
                    ) : (
                      <div className="w-24 h-24 rounded-md bg-muted border flex items-center justify-center text-muted-foreground">
                        <ImageIcon className="w-8 h-8" />
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label>Tags (comma separated)</Label>
                  <Input placeholder="React, Tailwind, Node.js" required value={formData.tags} onChange={e => setFormData({...formData, tags: e.target.value})} />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Live Demo URL (Optional)</Label>
                    <Input value={formData.demoUrl} onChange={e => setFormData({...formData, demoUrl: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <Label>GitHub URL (Optional)</Label>
                    <Input value={formData.githubUrl} onChange={e => setFormData({...formData, githubUrl: e.target.value})} />
                  </div>
                </div>
                
                <Button type="submit" className="w-full"><Plus className="w-4 h-4 mr-2" /> Add Project</Button>
              </form>
            </CardContent>
          </Card>
          
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Manage Projects</h2>
            <div className="grid gap-4">
              {projects.length === 0 ? (
                <p className="text-muted-foreground">No projects yet.</p>
              ) : (
                projects.map(project => (
                  <Card key={project.id} className="overflow-hidden">
                    <div className="flex flex-col sm:flex-row">
                      <div className="w-full sm:w-48 h-32 bg-cover bg-center" style={{ backgroundImage: `url(${project.imageUrl})` }} />
                      <div className="p-4 flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="font-bold text-lg leading-tight">{project.title}</h3>
                          <p className="text-sm text-muted-foreground line-clamp-1">{project.description}</p>
                          <div className="flex flex-wrap gap-1 mt-2">
                            {project.tags.slice(0, 3).map(tag => (
                              <Badge key={tag} variant="outline" className="text-[10px] px-1 py-0">{tag}</Badge>
                            ))}
                            {project.tags.length > 3 && <Badge variant="outline" className="text-[10px] px-1 py-0">+{project.tags.length - 3}</Badge>}
                          </div>
                        </div>
                        <div className="flex justify-end gap-2 mt-4 sm:mt-0">
                          <Button size="sm" variant="destructive" onClick={() => deleteProject(project.id)}>
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

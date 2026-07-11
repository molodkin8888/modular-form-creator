import { Route, Routes, useParams } from 'react-router-dom'
import { UnsavedBufferGuard } from '../components'
import { EditBufferProvider } from '../context/EditBufferProvider'
import { BasicInfoPage } from '../pages/BasicInfoPage'
import { ProjectDetailsPage } from '../pages/ProjectDetailsPage'
import { ResourceDetailsPage } from '../pages/ResourceDetailsPage'
import { ResourceOverviewPage } from '../pages/ResourceOverviewPage'

export function ResourceRoutes() {
  const { resourceId } = useParams()

  return (
    <EditBufferProvider key={resourceId}>
      <UnsavedBufferGuard />
      <Routes>
        <Route index element={<ResourceOverviewPage />} />
        <Route path="details" element={<ResourceDetailsPage />} />
        <Route path="basic-info" element={<BasicInfoPage />} />
        <Route path="project-details" element={<ProjectDetailsPage />} />
      </Routes>
    </EditBufferProvider>
  )
}

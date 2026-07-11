import { Navigate, Route } from 'react-router-dom'
import { AppLayout } from '../components'
import { ResourcesListPage } from '../pages/ResourcesListPage'
import { ResourceRoutes } from './ResourceRoutes'

export const appRouteElements = (
  <>
    <Route path="/" element={<Navigate to="/resources" replace />} />
    <Route element={<AppLayout />}>
      <Route path="/resources" element={<ResourcesListPage />} />
      <Route path="/resources/:resourceId/*" element={<ResourceRoutes />} />
    </Route>
    <Route path="*" element={<Navigate to="/resources" replace />} />
  </>
)

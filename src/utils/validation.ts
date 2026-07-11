import {
  CATEGORY_OPTIONS,
  PRIORITY_OPTIONS,
  TEAM_MEMBER_OPTIONS,
} from '../constants/formOptions'
import type { BasicInfo, ProjectDetails } from '../types/resource'

const NAME_REGEX = /^[A-Za-z0-9 -]+$/
const OWNER_REGEX = /^[A-Za-z ]+$/
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const INTEGER_REGEX = /^\d+$/

export type ValidationErrors<T> = Partial<Record<keyof T, string>>

export function validateBasicInfo(data: BasicInfo): ValidationErrors<BasicInfo> {
  const errors: ValidationErrors<BasicInfo> = {}

  const name = data.resourceName.trim()
  if (!name) {
    errors.resourceName = 'Resource name is required'
  } else if (name.length > 255) {
    errors.resourceName = 'Must be at most 255 characters'
  } else if (!NAME_REGEX.test(name)) {
    errors.resourceName = 'Only letters, numbers, spaces, and hyphens allowed'
  }

  const owner = data.owner.trim()
  if (!owner) {
    errors.owner = 'Owner is required'
  } else if (owner.length > 255) {
    errors.owner = 'Must be at most 255 characters'
  } else if (!OWNER_REGEX.test(owner)) {
    errors.owner = 'Only letters and spaces allowed'
  }

  const email = data.email.trim()
  if (!email) {
    errors.email = 'Email is required'
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Must be a valid email'
  }

  const description = data.description.trim()
  if (!description) {
    errors.description = 'Description is required'
  } else if (description.length > 1000) {
    errors.description = 'Must be at most 1000 characters'
  }

  if (!data.priority) {
    errors.priority = 'Priority is required'
  } else if (!PRIORITY_OPTIONS.some((option) => option.value === data.priority)) {
    errors.priority = 'Must be one of: low, medium, high'
  }

  return errors
}

export function validateProjectDetails(
  data: ProjectDetails,
): ValidationErrors<ProjectDetails> {
  const errors: ValidationErrors<ProjectDetails> = {}

  const projectName = data.projectName.trim()
  if (!projectName) {
    errors.projectName = 'Project name is required'
  } else if (projectName.length > 255) {
    errors.projectName = 'Must be at most 255 characters'
  } else if (!NAME_REGEX.test(projectName)) {
    errors.projectName = 'Only letters, numbers, spaces, and hyphens allowed'
  }

  const budget = data.budget.trim()
  if (!budget) {
    errors.budget = 'Budget is required'
  } else if (!INTEGER_REGEX.test(budget)) {
    errors.budget = 'Must be a whole number'
  }

  if (!data.category) {
    errors.category = 'Category is required'
  } else if (!CATEGORY_OPTIONS.some((option) => option.value === data.category)) {
    errors.category = 'Must be one of: internal, external, vendor'
  }

  if (!data.options || data.options.length === 0) {
    errors.options = 'At least one team member is required'
  } else {
    const invalid = data.options.find(
      (option: string) => !TEAM_MEMBER_OPTIONS.includes(option),
    )
    if (invalid) {
      errors.options = `Invalid team member: ${invalid}`
    }
  }

  return errors
}

export function isBasicInfoComplete(info: BasicInfo): boolean {
  return !hasErrors(validateBasicInfo(info))
}

export function isProjectDetailsComplete(details: ProjectDetails): boolean {
  return !hasErrors(validateProjectDetails(details))
}

export function hasErrors<T>(errors: ValidationErrors<T>): boolean {
  return Object.keys(errors).length > 0
}

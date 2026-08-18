export type Assignment = {
  id: string
  title: string
  dueDate: string // ISO
  statement: string
  submitted?: boolean
  submissionFileName?: string
}

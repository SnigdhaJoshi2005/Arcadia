export interface Game {
  id: string
  title: string
  description: string
  category: string
  thumbnail: string
  active: boolean
  featured?: boolean
  comingSoon?: boolean
}

export function loadGamePlayerPage() {
  return import('../pages/GamePlayerPage')
}

export function prefetchGamePlayerPage(): void {
  void loadGamePlayerPage()
}

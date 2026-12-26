const menu = document.querySelector('.hamburger')
document.addEventListener('click', (event) => {
  if (menu?.open && (!menu.contains(event.target) || event.target.closest('a'))) menu.open = false
})
document.addEventListener('keydown', (event) => {
  if (menu?.open && event.key === 'Escape') {
    menu.open = false
    menu.querySelector('summary').focus()
  }
})
const language = document.querySelector('.language')
function localizeLink() {
  const url = new URL(language.href)
  url.hash = location.hash
  language.href = url.href
}
localizeLink()
window.addEventListener('hashchange', localizeLink)
const offer = document.querySelector('.pricing .offer')
if (offer) {
  const end = Date.parse(offer.dataset.endsAt)
  const regular = document.querySelector('.pricing .regular')
  const discount = document.querySelector('.pricing .discount')
  let timer
  function updateOffer() {
    clearTimeout(timer)
    const remaining = end - Date.now()
    regular.hidden = remaining > 0
    discount.hidden = offer.hidden = remaining <= 0
    // Recheck long offers daily to stay within the browser's timeout limit.
    if (remaining > 0) timer = setTimeout(updateOffer, Math.min(remaining, 86400000))
  }
  updateOffer()
  window.addEventListener('pageshow', updateOffer)
  document.addEventListener('visibilitychange', updateOffer)
}
const dialog = document.querySelector('.lightbox')
if (typeof dialog?.showModal === 'function') {
  const viewport = dialog.querySelector('.magnify')
  const dismiss = dialog.querySelector('button')
  dismiss.addEventListener('click', () => dialog.close())
  dialog.addEventListener('close', () => viewport.replaceChildren())
  dialog.addEventListener('click', (event) => {
    const r = dialog.getBoundingClientRect()
    if (
      event.target === dialog &&
      (event.clientX < r.left ||
        event.clientX >= r.right ||
        event.clientY < r.top ||
        event.clientY >= r.bottom)
    )
      dialog.close()
  })
  for (const link of document.querySelectorAll('.zoom')) {
    link.addEventListener('click', (event) => {
      if (event.button || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
      event.preventDefault()
      const picture = new Image(1080, 620)
      picture.removeAttribute('height')
      picture.src = link.getAttribute('href')
      picture.alt = link.closest('figure').querySelector('img').alt
      viewport.replaceChildren(picture)
      viewport.tabIndex = 0
      dialog.showModal()
      dismiss.focus()
      viewport.scrollTo(0, 0)
    })
  }
}
if (navigator.clipboard?.writeText) {
  for (const button of document.querySelectorAll('.copy')) {
    const status = button.querySelector('span')
    const initial = status.textContent
    const commands = button.closest('.code').querySelector('code').textContent
    let timer
    button.hidden = false
    button.addEventListener('click', async () => {
      clearTimeout(timer)
      try {
        await navigator.clipboard.writeText(commands)
        status.textContent = button.dataset.done
      } catch {
        status.textContent = button.dataset.fail
      }
      timer = setTimeout(() => {
        status.textContent = initial
      }, 3500)
    })
  }
}

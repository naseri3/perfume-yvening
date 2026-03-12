function scroll() {
    const scrollTop = document.querySelector('#scrolltoTop')
    const primaryNavbar = document.querySelector('#navbar')

    scrollTop.addEventListener('click', () =>
        window.scrollTo({ top: 0, behavior: 'smooth' })
    )
    window.onscroll = () => scrollFunction()
    function scrollFunction() {
        if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
            scrollTop.style.display = 'block'
            primaryNavbar.classList.add('bg-drand-strong')
            primaryNavbar.classList.remove('bg-drand-ligh')
        } else {
            scrollTop.style.display = 'none'
            primaryNavbar.classList.remove('bg-drand-strong')
            primaryNavbar.classList.add('bg-drand-ligh')
        }
    }
}
scroll();
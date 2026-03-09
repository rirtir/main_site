const data = [
    {
        category: "Research",
        links: [
            {
                title: "Google Scholar",
                url: "https://scholar.google.com",
                desc: "Papers"
            },
            {
                title: "GitHub",
                url: "https://github.com",
                desc: "Code repositories"
            }
        ]
    },

    {
        category: "Creation",
        links: [
            {
                title: "YouTube",
                url: "https://youtube.com",
                desc: "Music / 3DCG"
            },
            {
                title: "SoundCloud",
                url: "https://soundcloud.com",
                desc: "Music works"
            }
        ]
    },

    {
        category: "Tools",
        links: [
            {
                title: "Gmail",
                url: "https://mail.google.com",
                desc: "Mail"
            },
            {
                title: "Notion",
                url: "https://notion.so",
                desc: "Notes"
            }
        ]
    }
]

const container = document.getElementById("container")

data.forEach(cat => {
    const section = document.createElement("div")
    section.className = "category"

    const title = document.createElement("h2")
    title.textContent = cat.category
    section.appendChild(title)

    const grid = document.createElement("div")
    grid.className = "links"

    cat.links.forEach(link => {
        const a = document.createElement("a")
        a.href = link.url
        a.className = "card"
        a.target = "_blank"

        a.innerHTML = `
<strong>${link.title}</strong>
<p>${link.desc}</p>
`

        grid.appendChild(a)
    })

    section.appendChild(grid)
    container.appendChild(section)
})
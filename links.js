const data = [
    {
        category: "Game",
        links: [
            {
                title: "ito",
                url: "https://rirtir.com/ito/",
                desc: "スマホ一台で遊べる"
            },
            {
                title: "ボブジテン",
                url: "https://rirtir.com/bob/",
                desc: "スマホ一台で遊べる"
            },
            {
                title: "ito-online",
                url: "https://ito-online.onrender.com/",
                desc: "それぞれのスマホで遊べる"
            },
            {
                title: "ぽっちゃりタイガー",
                url: "https://pochari-tiger.onrender.com/",
                desc: "制作中（ベータ版）"
            },
            {
                title: "インクリメンタルゲーム",
                url: "https://rirtir.com/incremental/",
                desc: "制作中（デモ版）"
            }
        ]
    },
    {
        category: "ImageProcessing",
        links: [
            {
                title: "輝度値→アルファ変換",
                url: "https://rirtir.com/Line2AlphaConverter/",
                desc: "グレースケール画像を透過画像にする"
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
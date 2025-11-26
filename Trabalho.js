function processar(doc){
        let noticia = doc.querySelectorAll("._evg");
        let ul = document.createElement("ul");
        ul.classList.add("card-container"); 
        let seen = new Set(); 

        noticia.forEach(element => {
            let uniqueKey = element.querySelector(".feed-post-body-title")?.innerText || element.innerHTML; // Usa o título ou conteúdo como chave única
            if (!seen.has(uniqueKey)) { 
                seen.add(uniqueKey);
                let li = document.createElement("li");
                li.classList.add("card-item"); 
                li.innerHTML = element.innerHTML;
                ul.appendChild(li);
            }
        });

        document.body.appendChild(ul);
    }

    function teste3(){
        fetch("https://cors-anywhere.com/https://ge.globo.com/getv/").then(response => {
            if(!response.ok){
                throw new Error("Chamada HTTP Falhou")
            }
            return response.text()
        }).then(dados =>{
            let parser = new DOMParser()
            let doc = parser.parseFromString(dados, "text/html")
            processar(doc)
        }).catch(erro => alert(erro))
    }
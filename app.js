// console.log ("=======Java Script is working")



    const searchInput = document.querySelector(`input`)
    const searchButton = document.querySelector(`button`)

    const foodItemsList = document.querySelector('#foodItemsList')

    const htmlForRecipe = `<div id="foodItem">
                <img style="border-radius: 50%; padding: 10px 20px;" src="https://tse3.mm.bing.net/th/id/OIP.pH6aoscXTkow9dIqkDFnTgAAAA?rs=1&pid=ImgDetMain&o=7&rm=3" alt="">
                <div id="titleDiscription">
                    <h1 style="font-size: 50px;">Title of Recipe</h1>
                    <p style="font-size: 40px; font-family: Cambria, Cochin, Georgia, Times, 'Times New Roman', serif;">Discription</p>
                </div>
            </div>`

     
            function myRecipesApiCall (foodName) {
                const myForkifyApiforAllRecipes = fetch(`https://forkify-api.herokuapp.com/api/v2/recipes?search=${foodName}`)

         foodItemsList.innerHTML = `<h1>Loading................</h1>`

        myForkifyApiforAllRecipes        
            .then((result) => {
                return result.json()
            })
        
            .then(function (result) {
                    const {data}  = result
                    const {recipes} = data
                    console.log (recipes);

                const myHtml = recipes.map((recipe) => {

                    return `<div Class= "foodItem" id="${recipe.id}" onclick="mySingleRecipeApi(this)">
                        <img style="border-radius: 50%; padding: 10px 20px; height: 200px; width: 200px;" src="${recipe.image_url}" alt="">
                        <div id="titleDiscription">
                            <h1 style="font-size: 40px;">${recipe.title}</h1>
                            <p style="font-size: 30px; font-family: Cambria, Cochin, Georgia, Times, 'Times New Roman', serif;">${recipe.publisher}</p>
                        </div>
                    </div>`
                    })

                    console.log(myHtml.join(''), '=====>>> myHtml');
                    
                    foodItemsList.innerHTML = myHtml.join('');
            })

            .catch(function (error) {
                console.log(error, "=====>>>err")
            });

            }

            searchButton.addEventListener(`click`, () => {
                myRecipesApiCall(searchInput.value);
            })


            function mySingleRecipeApi (element) {
                // console.log (element.id, '====> element.id')

                fetch(`https://forkify-api.herokuapp.com/api/v2/recipes/${element.id}`)

                        .then((result) => {
                            
                            return result.json()
                        })

                        .then((result) => {
                            // console.log(result)
                            
                            const {recipe} = result.data
                            const {image_url, title, ingredients} = recipe

                            const myLi =  ingredients.map((ingredient) => {
                                            return `<li style="font-size: 24px;">${ingredient.description}</li>`
                                        })
                                console.log(myLi)


                            const itmesDisplayArea = document.querySelector("#itmesDisplayArea")

                            itmesDisplayArea.setAttribute("data-recipe-id", recipe.id);

                            itmesDisplayArea.innerHTML = ` <div>
                                                        <img  style="height: 800px;  width: 1400px; overflow: hidden;" src="${image_url}" alt="">
                                                      </div>
                                        <h1 style="font-size: 50px; font-family: Arial, Helvetica, sans-serif;"> ${title}</h1>
                                        <ul>
                                            ${myLi.join('')}
                                        </ul>`
                        })
                            
                        .catch((error) => {
                            console.log(error)
                        });
                    }



            const resipeBar = document.querySelector("#resipeBar")

            resipeBar.innerHTML = `<img id="addRecipeBtn" src="/edit (1).png" style="width: 70px; height: 70px; cursor:pointer;">
                                    <h3 style="font-size: 30px;">ADD RECIPE</h3>`;

            function addRecipeToList(element) {
                console.log(element.id, "====>>>result")
                fetch(`https://forkify-api.herokuapp.com/api/v2/recipes/${element.id}`)

                .then((result) => {
                  return result.json()
                })

                .then((result) => {
                    console.log(result, "=====>>> Result")

                    const {recipe} = result.data
                    const {id,image_url, title } = recipe

                    const recipeHTML = `
                    <div class="foodItem" id="${id}" onclick="mySingleRecipeApi(this)">
                        <img src="${image_url}" style="height:100px;width:100px;">
                        <h3>${title}</h3>
                    </div>
                    `;

                    foodItemsList.innerHTML += recipeHTML;  
                })
                .catch((err) => {
                    console.log(err)
                });
            }

                resipeBar.addEventListener("click", function (element) {

                    if (element.target.id === "addRecipeBtn") {

                        const selectedRecipe = document.querySelector("#itmesDisplayArea");

                        const recipeId = selectedRecipe.getAttribute("data-recipe-id");

                        if (!recipeId) {
                            alert("Select a recipe first");
                            return;
                        }

                        addRecipeToList({ id: recipeId });
                    }
                });



















            // const addBtn = document.querySelector("#addRecipeBtn");

            // addBtn.addEventListener("click", () => {
            //     const selectedRecipe = document.querySelector("#itmesDisplayArea");

            //     if(!selectedRecipe){
            //         alert("Select a recipe first");
            //         return;
            //     }

            //     addRecipeToList({ id: selectedRecipe.getAttribute("data-recipe-id") });
            // });






            




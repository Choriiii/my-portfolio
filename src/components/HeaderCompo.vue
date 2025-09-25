<template>
  <div>
    <header>
        <div>
        <a href="#"><img src="../assets/logo.png" alt="Logo"></a>
        </div>
        <div>
            <ul>
                <li><router-link to="/">Home</router-link></li>
                <li><router-link to="/myprojects">My Projects</router-link></li>
                <li><router-link to="/contact">Let's reach out!</router-link></li>
            </ul>
        </div>
        

    </header>
    <router-view/>

  </div>
</template>

<script>
export default {
    name:'HeaderCompo',
    data(){

    }

}
</script>

<style>
*{
    list-style: none;
    text-decoration: none;
}
header{
    background-color:white;
    font-family: 'Satisfy', cursive;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0px 30px;
    border: solid 0.5px black;
    margin: 0;
    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}
header img{
    max-width: 130px;
}
header ul {
    display: flex;
    gap: 20px;
    margin: 0;
    padding: 0;
}
header li {
    margin: 0;
}
header a {
    color: #2c3e50;
    font-size: 1.2rem;
    font-weight: bold;
    transition: all 0.3s ease;
    padding: 10px 15px;
    border-radius: 25px;
}
header a:hover {
    background: linear-gradient(45deg, #3498db, #2980b9);
    color: white;
    transform: translateY(-2px);
}
header a.router-link-active {
    background: linear-gradient(45deg, #e74c3c, #c0392b);
    color: white;
}



</style>
<template>
  <div class="register-page">
    <HeaderGuest />

    <main class="main-content">
      <section class="left">
        <img src="/ZeniVault_napis.png" alt="ZeniVault" class="logo-text" />
        <p class="subtitle">Dołącz do nas i kontroluj swoje finanse</p>

        <input type="text" v-model="form.username" placeholder="Twój nickname" class="input-field" />
        <input type="email" v-model="form.email" placeholder="Twój email" class="input-field" />
        <input type="password" v-model="form.password" placeholder="Hasło" class="input-field" />
        <input type="password" v-model="form.password2" placeholder="Powtórz hasło" class="input-field" />
        <input type="text" v-model="form.first_name" placeholder="Imię" class="input-field" />
        <input type="text" v-model="form.last_name" placeholder="Nazwisko" class="input-field" />

        <button class="start-button" @click="register">Zarejestruj się</button>
        <p v-if="message" class="message">{{ message }}</p>
      </section>

      <section class="right">
        <img src="/starting_picture.png" alt="Ilustracja" class="illustration" />
      </section>
    </main>

    <footer class="footer">
      © Wojskowa Akademia Techniczna 2025<br />
      ZeniVault
    </footer>
  </div>
</template>

<script setup>
import HeaderGuest from '@/components/HeaderGuest.vue'
import { ref } from 'vue'
import {API_URL} from "@/constants/const.js";
import axios from 'axios'
import {useRouter} from "vue-router";

const router = useRouter()

const form = ref({
  username: '',
  email: '',
  password: '',
  password2: '',
  first_name: '',
  last_name: ''
})

const message = ref('')

const register = async () => {
  if (form.value.password !== form.value.password2) {
    message.value = 'Hasła nie są zgodne!'
    return
  }

  try {
    const response = await axios.post(`${API_URL}/auth/register`, {
      username: form.value.username,
      email: form.value.email,
      password: form.value.password,
      firstName: form.value.first_name,
      lastName: form.value.last_name
    })
    message.value = 'Rejestracja zakończona sukcesem!'
    console.log(response.data)

    const loginResponse = await axios.post(`${API_URL}/auth/login`, {
      username: form.value.username,
      password: form.value.password
    })
    console.log(loginResponse.data)
    const token = loginResponse.data.token
    localStorage.setItem('authToken', token)

    await router.push('/ustaw-saldo')
  } catch (err) {
    console.log('Błąd podczas rejestracji: ', err)
    message.value = err.response?.data?.message || 'Coś poszło nie tak!'
  }
}
</script>

<style scoped>
.register-page {
  background-color: #5118fd;
  color: white;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 4rem 2rem;
  flex: 1;
  gap: 2rem;
  flex-wrap: wrap;
}

.left {
  max-width: 500px;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-left: 12rem;
  margin-top: -40px;
  align-items: center;
  text-align: center;
}

.logo-text {
  max-width: 550px;
}

.subtitle {
  font-size: 2rem;
  margin-top: -0.5rem;
}

.input-field {
  padding: 0.75rem 1rem;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  width: 100%;
  margin-top: 1rem;
}

.start-button {
  margin-top: 1rem;
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 999px;
  background-color: #180555;
  color: white;
  font-weight: bold;
  cursor: pointer;
  font-size: 1.1rem;
}

.start-button:hover {
  opacity: 0.85;
  transform: scale(1.02);
  transition: all 0.2s ease;
}

.right .illustration {
  max-width: 550px;
  width: 100%;
  transform: rotate(6deg);
  margin-top: -40px;
  margin-left: -40px;
  transition: transform 0.3s ease;
}

.footer {
  text-align: center;
  padding: 2rem 1rem;
  font-size: 0.9rem;
  color: white;
}

.message {
  margin-top: 0.5rem;
  color: #ffd700;
  font-weight: bold;
}
</style>

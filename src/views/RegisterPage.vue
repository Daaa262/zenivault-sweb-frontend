<template>
  <div class="register-page">
    <HeaderGuest />

    <main class="main-content">
      <section class="left">
        <img src="/ZeniVault_napis.png" alt="ZeniVault" class="logo-text" />
        <p class="subtitle">Dołącz do nas i kontroluj swoje finanse</p>

        <!-- USERNAME -->
        <input
            type="text"
            v-model="form.username"
            placeholder="Twój nickname"
            class="input-field"
        />
        <p v-if="filteredUsername" class="error">{{ filteredUsername }}</p>

        <!-- EMAIL -->
        <input
            type="email"
            v-model="form.email"
            placeholder="Twój email"
            class="input-field"
        />
        <p v-if="errors.email" class="error">{{ errors.email }}</p>

        <!-- PASSWORD -->
        <input
            type="password"
            v-model="form.password"
            placeholder="Hasło"
            class="input-field"
        />
        <p v-if="errors.password" class="error">{{ errors.password }}</p>

        <!-- PASSWORD 2 -->
        <input
            type="password"
            v-model="form.password2"
            placeholder="Powtórz hasło"
            class="input-field"
        />
        <p v-if="errors.password2" class="error">{{ errors.password2 }}</p>

        <!-- FIRST NAME -->
        <input
            type="text"
            v-model="form.first_name"
            placeholder="Imię"
            class="input-field"
        />
        <p v-if="errors.first_name" class="error">{{ errors.first_name }}</p>

        <!-- LAST NAME -->
        <input
            type="text"
            v-model="form.last_name"
            placeholder="Nazwisko"
            class="input-field"
        />
        <p v-if="errors.last_name" class="error">{{ errors.last_name }}</p>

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
import {computed, ref} from 'vue'
import { API_URL } from '@/constants/const.js'
import axios from 'axios'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

const form = ref({
  username: '',
  email: '',
  password: '',
  password2: '',
  first_name: '',
  last_name: ''
})


const filteredUsername = computed(() => {
  if(!form.value.username) return 'Podaj username'
  if(!usernameRegex.test(form.value.username)) return 'Wpisz poprawne username'
  return ''
})


if (route.query.username) {
  form.value.username = route.query.username
}

const message = ref('')
const errors = ref({
  username: '',
  email: '',
  password: '',
  password2: '',
  first_name: '',
  last_name: ''
})

// REGEX-y
const usernameRegex = /^[a-zA-Z0-9]{3,20}$/
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const passwordRegex =
    /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_\-+={}[\]|:;"'<>,.?/~`]).{8,}$/

// WALIDACJA FORMULARZA
const validateForm = () => {
  let valid = true

  errors.value = {
    username: '',
    email: '',
    password: '',
    password2: '',
    first_name: '',
    last_name: ''
  }

  if (!usernameRegex.test(form.value.username)) {
    errors.value.username =
        'Nazwa użytkownika musi mieć 3–20 znaków i zawierać tylko litery lub cyfry (bez spacji).'
    valid = false
  }

  if (!emailRegex.test(form.value.email)) {
    errors.value.email = 'Podaj poprawny adres email.'
    valid = false
  }

  if (!passwordRegex.test(form.value.password)) {
    errors.value.password =
        'Hasło musi mieć min. 8 znaków, wielką literę, cyfrę i znak specjalny.'
    valid = false
  }

  if (form.value.password !== form.value.password2) {
    errors.value.password2 = 'Hasła muszą być identyczne.'
    valid = false
  }

  if (!form.value.first_name.trim()) {
    errors.value.first_name = 'Imię jest wymagane.'
    valid = false
  }

  if (!form.value.last_name.trim()) {
    errors.value.last_name = 'Nazwisko jest wymagane.'
    valid = false
  }

  return valid
}

// REJESTRACJA
const register = async () => {
  if (!validateForm()) return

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

    const token = loginResponse.data.token
    localStorage.setItem('authToken', token)

    await router.push('/ustaw-saldo')
  } catch (err) {
    const status = err.response?.status
    const backendMsg = err.response?.data?.message || ''

    if (status === 409) {
      message.value = 'Taki użytkownik już istnieje!'
    }
    else if(status === 500){
      message.value = 'Taki mail już istnieje!'
    }
    else {
      message.value = backendMsg || 'Wystąpił błąd podczas logowania'
    }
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

.error {
  color: #ffcc00;
  font-size: 0.9rem;
  margin-top: -0.7rem;
  text-align: left;
  width: 100%;
}
</style>

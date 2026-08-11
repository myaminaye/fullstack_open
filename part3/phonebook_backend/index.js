require('dotenv').config()
const express = require('express')
const morgan = require('morgan')
const PhoneBook = require('./models/contact')

const app = express()

app.use(express.json())
app.use(express.static('dist'))

morgan.token('body', (request) => {
  return JSON.stringify(request.body)
})

app.use(morgan(':method :url :status :response-time ms :body'))

// Get all contacts
app.get('/api/persons', (request, response, next) => {
  PhoneBook.find({}).then(contacts => {
    response.json(contacts)
  })
    .catch(error => next(error))
})

// Get Info
app.get('/info', (request, response, next) => {
  PhoneBook.countDocuments({})
    .then(personsCount => {
      const currentDate = new Date()

      response.send(`
      <p>Phonebook has info for ${personsCount} people</p>
      <p>${currentDate}</p>
    `)
    })
    .catch(error => next(error))
})

// Get one contact
app.get('/api/persons/:id', (request, response, next) => {
  PhoneBook.findById(request.params.id)
    .then(contact => {
      if (contact) {
        response.json(contact)
      }
      else {
        response.status(404).end();
      }
    })
    .catch(error => next(error))
})

// Delete contact
app.delete('/api/persons/:id', (request, response, next) => {
  const id = request.params.id

  PhoneBook.findByIdAndDelete(id)
    .then(() => {
      response.status(204).end()
    })
    .catch(error => next(error))
})

// Create new contact
app.post('/api/persons', (request, response, next) => {
  const body = request.body

  if (!body.name) {
    return response.status(400).json({
      error: 'Name is missing'
    })
  }

  if (!body.number) {
    return response.status(400).json({
      error: 'Number is missing'
    })
  }

  const contact = new PhoneBook({
    name: body.name,
    number: body.number
  })

  contact.save().then(savedContact => {
    response.json(savedContact)
  })
    .catch(error => next(error))
})

// Update existing contact
app.put('/api/persons/:id', (request, response, next) => {
  const { name, number } = request.body

  PhoneBook.findById(request.params.id)
    .then(contact => {
      if (!contact) {
        return response.status(404).end()
      }

      contact.name = name
      contact.number = number

      return contact.save().then((updatedContact) => {
        response.json(updatedContact)
      })
    })
    .catch(error => next(error))
})

const unknownEndpoint = (request, response) => {
  response.status(404).send({ error: 'unknown endpoint' })
}

app.use(unknownEndpoint)

const errorHandler = (error, request, response, next) => {
  console.error(error.message)

  if (error.name === 'CastError') {
    return response.status(400).send({ error: 'malformatted id' })
  }
  else if (error.name === 'ValidationError') {
    return response.status(400).json({ error: error.message })
  }

  next(error)
}

app.use(errorHandler)

const PORT = process.env.PORT

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})


// order
// app.use(express.json())
// app.use(express.static('dist'))

// // Morgan
// app.use(morgan(...))

// // Routes
// app.get(...)
// app.post(...)
// app.delete(...)

// // Unknown endpoint
// app.use(unknownEndpoint)

// // Error handler — ALWAYS LAST
// app.use(errorHandler)


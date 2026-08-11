const mongoose = require('mongoose')

if (process.argv.length < 4) {
  console.log('give username and password as arguments')
  process.exit(1)
}

const db_username = process.argv[2]
const db_password = process.argv[3]
const new_name = process.argv[4]
const new_number = process.argv[5]

const url = `mongodb+srv://${db_username}:${encodeURIComponent(db_password)}@cluster0.ocxyg0g.mongodb.net/?appName=Cluster0`

mongoose.set('strictQuery', false)

const phoneBookSchema = new mongoose.Schema({
  name: String,
  number: String,
})

const PhoneBook = mongoose.model('PhoneBook', phoneBookSchema)

mongoose.connect(url)
  .then(() => {
    console.log('connected to MongoDB')

    if (process.argv.length === 4) {
      console.log('Phone book:')
      PhoneBook.find({}).then(result => {
        result.forEach(phonebook => {
          console.log(phonebook.name + ' ' + phonebook.number)
        })
        console.log(`added ${new_name} number ${new_number} to phonebook`)
        mongoose.connection.close()
      })
    }
    if (process.argv.length === 6) {
      const contact = new PhoneBook({
        name: new_name,
        number: new_number,
      })

      return contact.save()
    }

    // PhoneBook.find({name: 'Peter'}).then(result => {
    //   result.forEach(phonebook => {
    //     console.log(phonebook)
    //   })
    //   mongoose.connection.close()
    // })
  })
  .then(() => {
    return mongoose.connection.close()
  })
  .catch(error => {
    console.log('error:', error.message)
  })
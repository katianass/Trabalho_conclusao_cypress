import userData from '../fixtures/example.json'
import { faker } from '@faker-js/faker'


describe('Automation Exercise', () => {
  beforeEach(() => {
    //cy.viewport('iphone-xr')
    cy.visit('https://automationexercise.com')
    cy.get('.shop-menu').should('be.visible')
    cy.get('a[href="/login"]').click()
  }); 

  it('Exemplos de logs', () => {
    cy.log('STEP 1:: PGATS AUTOMACAO WEB CY LOG')
    cy.log('STEP 2:: PGATS AUTOMACAO WEB CY LOG')

    cy.log(`Nome do usuário: ${userData.name}`)
    cy.log(`Email do usuário: ${userData.email}`)
        
    console.log('PGATS AUTOMACAO WEB CONSOLE LOG')
  })

  it('Cadastrar um usuário', () => {
    const timestamp = new Date().getTime() // comando para gerar um email unico a cada teste

    cy.contains('New User Signup!').should('be.visible')
    
    cy.get('[data-qa="signup-name"]').type('QA Tester')
    cy.get('[data-qa="signup-email"]').type(`qa-tester-${timestamp}@teste.com`)

    cy.contains('button', 'Signup').click()

    //radio ou checkbox -> check
    cy.get('#id_gender1').check()
    //cy.get('input[type=radio]').check('Mrs')
    cy.get('input#password').type('123456', {log: false}) 

    //Para comomoboxes ou selects->select
    cy.get('select[data-qa="days"]').select('20')
    cy.get('select[data-qa="months"]').select('September')
    cy.get('select[data-qa="years"]').select('1990')

    cy.get('input[type=checkbox]#newsletter').check()
    cy.get('input[type=checkbox]#optin').check()

    cy.get('input#first_name').type('Bob')
    cy.get('input#last_name').type('Narcisio Pipoca')
    cy.get('input#company').type('PGATS')
    cy.get('input#address1').type('Rua dos ipês,n 1435')
    cy.get('select#country').select('Canada')
    cy.get('input#state').type('Califórnia')
    cy.get('input#city').type('Los Angeles')
    cy.get('[data-qa="zipcode"]').type('90001')
    cy.get('[data-qa="mobile_number"]').type('+1 123 456 7890')    

    //act
    cy.get('[data-qa="create-account"]').click()

    //assert
    cy.url().should('includes', 'account_created')
    cy.contains('b','Account Created!')
    cy.get('h2[data-qa="account-created"]').should('have.text', 'Account Created!')
  })
  
  it('Login de usuário com e-mail e senha corretos',() =>{
    cy.get('[data-qa="login-email"]').type('qa-tester-1759792338389@teste.com')
    cy.get('[data-qa="login-password"]').type(123456)

    cy.get('[data-qa="login-button"]').click()

    cy.get('i.fa-user').parent().should('contain','QA Tester')

  })

  it('Login de usuário com e-mail e senha incorretos',() =>{

    cy.get('[data-qa="login-email"]').type('qa-tester-1759792338389@teste.com')
    cy.get('[data-qa="login-password"]').type(54321)

    cy.get('[data-qa="login-button"]').click()

    cy.get('.login-form > form > p').should('contain', 'Your email or password is incorrect!')    
  
  })

  it('Logout de usuário', () => {

    cy.get('[data-qa="login-email"]').type('qa-tester-1759792338389@teste.com')
    cy.get('[data-qa="login-password"]').type(123456)

    cy.get('[data-qa="login-button"]').click()

    cy.get('i.fa-user').parent().should('contain','QA Tester')

    //act
    cy.get('a[href="/logout"]').should('be.visible').click()

    //assert
    cy.url().should('contains','login')
  })

  it('Cadastrar Usuário com e-mail existente no sistema',()=>{

    cy.get('[data-qa="signup-name"]').type('QA Tester')
    cy.get('[data-qa="signup-email"]').type('qa-tester-1759792338389@teste.com')

    cy.contains('button','Signup').click()

    cy.get('.signup-form > form > p').should('contain','Email Address already exist!')
  })
  it('Enviar um Formulário de contato com upload de arquivo', () => {
    cy.get('a[href*=contact]').click()
    cy.get('[data-qa="name"]').type(userData.name)
    cy.get('[data-qa="email"]').type(userData.email)
    cy.get('[data-qa="subject"]').type(userData.subject)
    cy.get('[data-qa="message"]').type(userData.message)

    cy.fixture('example.json').as('arquivo')
    cy.get('input[type=file]').selectFile('@arquivo')

    cy.get('[data-qa="submit-button"]').click()

    cy.get('.status')
      .should('be.visible')
    cy.get('.status')
      .should('have.text', 'Success! Your details have been submitted successfully.')
  })

  it('Verificar todos os produtos e a página de detalhes do produto', () => {
    cy.get('a[href="/products"]').click()
    cy.url().should('include', '/products')
    cy.get('.features_items').should('be.visible')

    cy.get('.features_items .product-image-wrapper').first().find('a').contains('View Product').click()
    cy.url().should('include', '/product_details/')
    cy.get('.product-information').within(() => {
      cy.get('h2').should('be.visible')
      cy.contains('Category').should('be.visible')
      cy.contains('Rs.').should('be.visible')
      cy.contains('Availability:').should('be.visible')
      cy.contains('Condition:').should('be.visible')
      cy.contains('Brand:').should('be.visible')
    })
  })

  it('Pesquisar produtos', () => {
    cy.get('a[href="/products"]').click()
    cy.url().should('include', '/products')
    cy.get('.title.text-center')
      .should('be.visible')
      .and('have.text', 'All Products')
    const produto = 'dress'

    cy.get('#search_product').type(produto)
    cy.get('#submit_search').click()

    cy.get('.product-image-wrapper')
      .should('exist')
      .and('be.visible')

    cy.log('Teste finalizado com sucesso! Todos os produtos pesquisados estão visíveis.')
  })

  it('Verificar assinatura na página inicial', () => {
    cy.scrollTo('bottom')
    cy.contains('Subscription')
      .should('be.visible')

    const email = `teste_${Date.now()}@email.com`
    cy.get('#susbscribe_email')
      .should('be.visible')
      .type(email)

    cy.get('#subscribe')
      .should('be.visible')
      .click()

    cy.get('.alert-success')
      .should('be.visible')
      .and('contain.text', 'You have been successfully subscribed!')
  })

  it('Fazer pedido: Registrar antes de finalizar a compra', () => {
    const userData = {
      name: faker.person.firstName(),
      email: faker.internet.email(),
      password: '123456',
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      address: faker.location.streetAddress(),
      country: 'Canada',
      state: faker.location.state(),
      city: faker.location.city(),
      zipcode: faker.location.zipCode(),
      mobile: faker.phone.number('##########')
    }

    cy.get('[data-qa="signup-name"]').type(userData.name)
    cy.get('[data-qa="signup-email"]').type(userData.email)
    cy.get('[data-qa="signup-button"]').click()

    cy.get('#id_gender1').check()
    cy.get('#password').type(userData.password)
    cy.get('#days').select('10')
    cy.get('#months').select('May')
    cy.get('#years').select('1995')
    cy.get('#newsletter').check()
    cy.get('#optin').check()
    cy.get('#first_name').type(userData.firstName)
    cy.get('#last_name').type(userData.lastName)
    cy.get('#company').type('Automation Inc')
    cy.get('#address1').type(userData.address)
    cy.get('#country').select(userData.country)
    cy.get('#state').type(userData.state)
    cy.get('#city').type(userData.city)
    cy.get('#zipcode').type(userData.zipcode)
    cy.get('#mobile_number').type(userData.mobile)
    cy.get('[data-qa="create-account"]').click()

    cy.contains('Account Created!').should('be.visible')
    cy.get('[data-qa="continue-button"]').click()
    cy.contains(`Logged in as ${userData.name}`).should('be.visible')

    cy.get('.features_items').find('.col-sm-4').first().scrollIntoView().trigger('mouseover')
    cy.contains('Add to cart').click()
    cy.contains('Continue Shopping').click()

    cy.get('.features_items').find('.col-sm-4').eq(1).scrollIntoView().trigger('mouseover')
    cy.contains('Add to cart').click()

    cy.contains('View Cart').click()

    cy.url().should('include', '/view_cart')
    cy.contains('Shopping Cart').should('be.visible')

    cy.contains('Proceed To Checkout').click()

    cy.get('.address_firstname').should('contain.text', userData.firstName)
    cy.get('.address_address1').should('contain.text', userData.address)

    cy.get('textarea[name="message"]').type('Pedido de teste automatizado.')
    cy.contains('Place Order').click()

    cy.get('[data-qa="name-on-card"]').type(`${userData.firstName} ${userData.lastName}`)
    cy.get('[data-qa="card-number"]').type('4111111111111111')
    cy.get('[data-qa="cvc"]').type('123')
    cy.get('[data-qa="expiry-month"]').type('12')
    cy.get('[data-qa="expiry-year"]').type('2027')

    cy.get('[data-qa="pay-button"]').click()

    cy.contains('Congratulations! Your order has been confirmed!').should('be.visible')

    cy.get('a[href="/delete_account"]').click()
    cy.contains('Account Deleted!').should('be.visible')
    cy.get('[data-qa="continue-button"]').click()
  })
})

  
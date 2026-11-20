import {test, expect} from '@playwright/test'

var userId

test('Get users', async ({request}) => {
   let response = await request.get('https://reqres.in/api/users?page=2')
   console.log(await response.json());
   await expect(response.status()).toBe(200)

})

test('Create users', async ({request}) => {
   let response1 = await request.post('https://reqres.in/api/users',
                       { data: { "name": "pavan", "job": "trainer"},
                       headers: { "Accept": "application/json"}
                       })
    console.log(await response1.json());
    // await expect(response1.status()).toBe(201)
    
    var res = await response1.json()
     userId = res.id
})

test('Update users', async ({request}) => {
    let response1 = await request.put('https://reqres.in/api/users/'+userId,
                       { data: { "name": "pavan", "job": "engineer"},
                       headers: { "Accept": "application/json"}
                       })
    console.log(await response1.json());
    // await expect(response1.status()).toBe(200)

})

test('Delete users', async ({request}) => {
    let response = await request.delete('https://reqres.in/api/users/'+userId)
    await expect(response.status()).toBe(204)
})
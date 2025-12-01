
authrouter
POST /signup
POST /login
post /logout

profilerouter
get /profile/view
patch /profile/edit
patch /profile/password

requestrouter
POST /request/send/intrested/:userid
post /request/send/ignored/:userid
post /request/review/accepted/:requestid
post /request/review/rejected/:requestid

userRouter
get /connections
get /requests/recieved
get /feed


status : ignored , intrested , accepted , rejected


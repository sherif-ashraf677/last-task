export interface Jwtpayload2 {
  aud: string;
  exp: number;
  'http://schemas.microsoft.com/ws/2008/06/identity/claims/role': string;
  'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name': string;
  'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier': string;
  iss: string;
}

// aud
// :
// "MyClients"
// exp
// :
// 1781742741
// http://schemas.microsoft.com/ws/2008/06/identity/claims/role
// :
// "Admin"
// http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name
// :
// "Mohamed01"
// http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier
// :
// "366a3433-72af-4d37-9a70-7ee06c51c65c"
// iss
// :
// "MyApi"

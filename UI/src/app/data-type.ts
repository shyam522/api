export interface product {
    _id: string,
    name: string,
    number: number,
    email: string,
    collage: string,
    age?: number,
    studentClass?: string,
    address?: string
}

export interface StudentListResponse {
    message: string,
    Student: product[],
    status: string
}

export interface StudentSingleResponse {
    message: string,
    Student: product,
    status: string
}

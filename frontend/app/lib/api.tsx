import { NextResponse } from "next/server";
import { Question, FormData } from "@/app/types/forms";

const BASE_URL =  'http://localhost:8080';
//   const response = await fetch(`${BASE_URL}${endpoint}`, {

export async function fetchForms(): Promise<FormData[]> {
  const res = await fetch('http://localhost:8080/forms');
  if (!res.ok) {
    throw new Error('Failed to fetch forms');
  }
  return res.json();
}

export async function createForms(formData: Omit<FormData, '_id'>) {
  const res = await fetch('http://localhost:8080/forms/create', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(formData),
  })
  if (!res.ok) {
    const err = await res.json()
    throw new Error(err.error || 'Failed to create form');
  }
  return res.json();
}

export async function getFormsByID(id: string) {
  const res = await fetch(`${BASE_URL}/forms/${id}` , {
    method: 'GET',
  })
  if (!res.ok) {
    throw new Error('Failed to fetch forms');
  }
  return res.json();
}

export async function getDrafts(): Promise<FormData[]> {
  const res = await fetch('http://localhost:8080/drafts');
  if (!res.ok) {
    throw new Error('Failed to fetch forms');
  }
  return res.json();
}

export async function getDraftByID(id: string): Promise<FormData> {
  const res = await fetch(`${BASE_URL}/drafts/${id}`);
  if (!res.ok) {
    throw new Error('Failed to fetch draft');
  }
  return res.json();
}

export async function updateDrafts(id: string, formData: Omit<FormData, '_id'>) {
  const res = await fetch(`${BASE_URL}/forms/${id}/update` , {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(formData),
  })
  if (!res.ok) {
    const err = await res.json()
    throw new Error(err.error || 'Failed to create form');
  }
  return res.json();
}

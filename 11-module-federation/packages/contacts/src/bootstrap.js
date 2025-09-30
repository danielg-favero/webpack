import React from 'react'
import { createRoot } from 'react-dom/client'

import Contact from './contact'

import 'bootstrap/dist/css/bootstrap.min.css'

const root = createRoot(document.getElementById('root'))
root.render(<Contact />)
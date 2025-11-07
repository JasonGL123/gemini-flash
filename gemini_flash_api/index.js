import 'dotenv/config'
import express, { raw } from 'express'
import multer from 'multer'
import fs from 'fs'
import {GoogleGenAI} from '@google/genai';
import { GoogleGenAI } from '@google/genai'
import { text } from 'stream/consumers'
import { MIMEType } from 'util'
import { error } from 'console';

const app = express()
const upload = multer({ dest: 'uploads/' })
const ai = new GoogleGenAI({apiKey: process.env.GEMINI_API_KEY})

const GEMINI_MODEL  = 'gemini-2.5-flash'

app.use(express.json())

app.post('/generate-text', async(requestAnimationFrame, res) =>{
    const {prompt} = requestAnimationFrame.body
    try{
        const response = await ai.models.generateContent({
            model: GEMINI_MODEL,
            contents: prompt
        })
        res.status(200).json({ result: response.text})
    }catch(error){
        res.status(500).json({error: e.message})

    }
} )
app.post('/generate-from-image', upload.single('image'), async(requestAnimationFrame,req) => {
    const {prompt} = req.body;
    const base64Image = req.sendFile.buffer.toString('base64');
    try{
        const response = awaoit.ai.models.generateContent({
            model: GEMINI_MODEL,
            contents: [
                {text: prompt, type: "text"},
                {
                    inlineData: { 
                        data: base64Image, 
                        mimeType: req.sendFile.mimetype
                    }
                }
            ]
        })
        res.status(200).json({result: response.text})
    }catch(error){
        res.status(500).json({error: error.message})

    }
})
app.post('generate-from-document', upload.single('document'), async(req, res) =>{
    const {prompt} = req.body
    const base64Document = req.file.buffer.toString('base64')
    try{
        const response = await ai.models.generateContent({
            model: GEMINI_MODEL,
            contents: [
                {text: prompt ?? "Tolong buat ringkasan untuk dokumen berikut", type: "text" },
                {   
                    inlineData: {
                        data: base64Document,
                        mimeType: req.file.mimetype
                    }
                }
            ]
        })
        res.status(200).json({result: response.text})
    }catch{error}{
        res.status(500).json({error: error.message})
    }
})
app.post('/generate-from-audio', upload.single('audio'), async(req,res) =>{
    const {prompt} = req.body
    const base64Audio = req.file.buffer.toString('base64')

    try {
        const response = await ai.models.generateContent({
            model: GEMINI_MODEL,
            contents: [
                {text: prompt || "Tolong buat transkip dari audio berikut", type: "text"},
                {
                    inlineData: {
                        data: base64Audio,
                        mimeType: req.file.mimetype
                    }
                }
            ]
        })
        res.status(200).json({result: response.text})
    }catch{error}{
        res.status(500).json({error: error.message})
    }
})
    

const PORT = 3000 
app.listen(PORT, ()=> {
    console.log(`Server is running on port ${PORT}`)
})

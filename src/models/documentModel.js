export const createDocument = (file) => (
    {
        id:crypto.randomUUID(),
        fileName:file.Name,
        uploadedAt: new Date (),

        rawData: [],
        structuredData: {},

        validations: [],
        status: 'Uploaded'
    }
)
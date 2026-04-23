package com.placement.app.model.service;

import com.placement.app.model.entity.Document;
import com.placement.app.model.repository.DocumentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;

@Service
public class DocumentServiceImpl implements DocumentService {

    private final DocumentRepository documentRepository;

    public DocumentServiceImpl(DocumentRepository documentRepository) {
        this.documentRepository = documentRepository;
    }

    public Document storeFile(MultipartFile file) throws IOException {
        String fileName = file.getOriginalFilename();
        Document document = new Document(fileName, file.getContentType(), file.getBytes());
        return documentRepository.save(document);
    }

    public Document getFile(Long fileId) {
        return documentRepository.findById(fileId).orElse(null);
    }
}

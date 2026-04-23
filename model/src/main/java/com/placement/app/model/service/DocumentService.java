package com.placement.app.model.service;

import com.placement.app.model.entity.Document;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;

public interface DocumentService {
    Document storeFile(MultipartFile file) throws IOException;
    Document getFile(Long fileId);
}

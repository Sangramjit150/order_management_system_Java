package com.example.demo.serializer;

import com.example.demo.model.Customer;
import com.fasterxml.jackson.core.JsonGenerator;
import com.fasterxml.jackson.databind.JsonSerializer;
import com.fasterxml.jackson.databind.SerializerProvider;
import java.io.IOException;

public class CustomerSerializer extends JsonSerializer<Customer> {
    @Override
    public void serialize(Customer customer, JsonGenerator gen, SerializerProvider serializers) throws IOException {
        gen.writeStartObject();
        gen.writeNumberField("id", customer.getId());
        gen.writeStringField("name", customer.getName());
        gen.writeStringField("email", customer.getEmail());
        gen.writeStringField("phone", customer.getPhone());
        gen.writeStringField("address", customer.getAddress());
        // DO NOT serialize orders field at all
        gen.writeEndObject();
    }
}

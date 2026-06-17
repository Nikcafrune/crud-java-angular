package com.crud.demo.service;

import com.crud.demo.model.Produto;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class ProdutoService {

    private final Map<Long, Produto> banco = new HashMap<>();
    private long proximoId = 1;

    public ProdutoService() {
        // Dados iniciais para já ter algo para mostrar
        salvar(new Produto(null, "Notebook Dell", 3500.00));
        salvar(new Produto(null, "Mouse Logitech", 150.00));
        salvar(new Produto(null, "Teclado Mecânico", 280.00));
    }

    public List<Produto> listarTodos() {
        return new ArrayList<>(banco.values());
    }

    public Optional<Produto> buscarPorId(Long id) {
        return Optional.ofNullable(banco.get(id));
    }

    public Produto salvar(Produto produto) {
        if (produto.getId() == null) {
            produto.setId(proximoId++);
        }
        banco.put(produto.getId(), produto);
        return produto;
    }

    public Optional<Produto> atualizar(Long id, Produto dados) {
        if (!banco.containsKey(id)) return Optional.empty();
        dados.setId(id);
        banco.put(id, dados);
        return Optional.of(dados);
    }

    public boolean deletar(Long id) {
        return banco.remove(id) != null;
    }
}

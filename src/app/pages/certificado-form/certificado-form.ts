import { Component, ViewChild } from '@angular/core';
import { SecondaryButton } from "../../_components/secondary-button/secondary-button";
import { PrimaryButton } from "../../_components/primary-button/primary-button";
import { FormsModule, NgForm, NgModel } from '@angular/forms';
import { NgStyle, NgClass } from '@angular/common';
import { Certificado } from '../../interfaces/certificado';
import { CertificadoService } from '../../_services/certificado';
import { v4 as uuidv4 } from 'uuid';
import { Router } from '@angular/router';

@Component({
  selector: 'app-certificado-form',
  imports: [SecondaryButton, PrimaryButton, FormsModule, NgStyle, NgClass],
  templateUrl: './certificado-form.html',
  styleUrl: './certificado-form.css'
})
export class CertificadoForm {
  constructor(private certificadoService: CertificadoService, private route: Router) {}

  @ViewChild('form') form!: NgForm

  atividade: string = '';

  certificado: Certificado = {
    id: '',
    nome: '',
    atividades: [],
    dataEmissao: ''
  };

  campoInvalido(control: NgModel) {
    return control.invalid && control.touched;
  }

  formInvalido() {
    return this.certificado.nome?.trim().length === 0 || this.certificado.atividades.length === 0;
  }

  adicionarAtividade() {
    const atividadeTrimmed = this.atividade.trim();
    if (atividadeTrimmed.length > 0) {
      this.certificado.atividades.push(atividadeTrimmed);
      this.atividade = '';
    }
  }

  excluirAtividade(index: number) {
    this.certificado.atividades.splice(index, 1);
  }

  submit() {
    if(this.formInvalido()) {
      alert('Preencha todos os dados')
      return;
    }

    this.certificado.id = uuidv4();
    this.certificado.dataEmissao = this.dataAtual();
    this.certificadoService.adicionarCertificado(this.certificado)

    /* this.certificado = this.estadoInicial()
    this.form.resetForm() */

    this.route.navigate(['certificados', this.certificado.id])
  }

  dataAtual() {
    const dataAtual = new Date();
    const dia = String(dataAtual.getDate()).padStart(2, '0');
    const mes = String(dataAtual.getMonth() + 1).padStart(2, '0');
    const ano = dataAtual.getFullYear();

    return `${dia}/${mes}/${ano}`;
  }

  estadoInicial(): Certificado {
    return {
      id: '',
      nome: '',
      atividades: [],
      dataEmissao: ''
    }
  }
}

import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
@Component({ selector: 'app-header', standalone: true, imports: [RouterLink], template: `
<nav class="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm"><div class="container">
<a class="navbar-brand fw-bold" routerLink="/home">MediCare Hospital</a>
<button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nav"><span class="navbar-toggler-icon"></span></button>
<div id="nav" class="collapse navbar-collapse"><div class="navbar-nav ms-auto"><a class="nav-link" routerLink="/home">Home</a><a class="nav-link" routerLink="/appointments">Appointments</a></div></div>
</div></nav>` }) export class HeaderComponent {}

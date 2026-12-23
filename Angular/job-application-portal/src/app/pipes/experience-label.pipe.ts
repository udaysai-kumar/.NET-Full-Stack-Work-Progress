import { Pipe, PipeTransform } from '@angular/core';
@Pipe({name:'experienceLabel',standalone:true}) export class ExperienceLabelPipe implements PipeTransform { transform(type:string, years?:number):string { return type === 'Experienced' ? `Experienced${years ? ` · ${years} years` : ''}` : 'Fresher'; } }

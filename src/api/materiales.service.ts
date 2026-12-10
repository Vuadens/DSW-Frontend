import type { Material } from '../models';
import { httpClient } from './httpClient';

interface MaterialDto {
  idMaterial: number;
  descripcion: string;
  stock: number;
}

type MaterialInput = Omit<Material, 'id'>;

const fromDto = (dto: MaterialDto): Material => ({
  id: dto.idMaterial,
  descripcion: dto.descripcion,
  stock: dto.stock,
});

const toDto = (material: MaterialInput) => ({
  descripcion: material.descripcion,
  stock: material.stock,
});

export const materialesService = {
  list: async () => (await httpClient.get<MaterialDto[]>('/materiales')).data.map(fromDto),
  create: async (material: MaterialInput) =>
    fromDto((await httpClient.post<MaterialDto>('/materiales', toDto(material))).data),
  update: async (id: number, material: MaterialInput) =>
    fromDto((await httpClient.patch<MaterialDto>(`/materiales/${id}`, toDto(material))).data),
  remove: async (id: number) => {
    await httpClient.delete(`/materiales/${id}`);
  },
};

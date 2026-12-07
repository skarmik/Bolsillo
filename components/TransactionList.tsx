"use client";

import { useMemo, useState } from "react";
import { Icon } from "@/components/Icons";
import { MovementRow } from "@/components/MovementRow";
import { getCategory } from "@/lib/categories";
import { formatDayLabel, localDateKey, normalizeText } from "@/lib/format";
import type { Movement, MovementType } from "@/lib/types";

type Filter = "all" | MovementType;

type TransactionListProps = {
  movements: Movement[];
  onDelete: (movement: Movement) => void;
};

type MovementGroup = {
  key: string;
  label: string;
  movements: Movement[];
};

export function TransactionList({ movements, onDelete }: TransactionListProps) {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const normalizedQuery = normalizeText(query.trim());
    return movements
      .filter((movement) => (filter === "all" ? true : movement.type === filter))
      .filter((movement) => {
        if (!normalizedQuery) return true;
        const category = getCategory(movement.category);
        return normalizeText(`${movement.concept} ${category.label}`).includes(normalizedQuery);
      })
      .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
  }, [movements, filter, query]);

  const groups = useMemo<MovementGroup[]>(() => {
    const map = new Map<string, MovementGroup>();
    for (const movement of filtered) {
      const key = localDateKey(movement.createdAt);
      const existing = map.get(key);
      if (existing) {
        existing.movements.push(movement);
      } else {
        map.set(key, {
          key,
          label: formatDayLabel(movement.createdAt),
          movements: [movement],
        });
      }
    }
    return Array.from(map.values());
  }, [filtered]);

  return (
    <section className="card history-card" aria-labelledby="movements-title">
      <div className="history-head">
        <div className="history-title">
          <h2 className="card-title" id="movements-title">
            Movimientos
          </h2>
          <span className="count-pill" aria-label={`${movements.length} movimientos`}>
            {movements.length}
          </span>
        </div>

        <div className="history-tools">
          <div className="filter-group" role="group" aria-label="Filtrar movimientos">
            {(
              [
                ["all", "Todos"],
                ["income", "Ingresos"],
                ["expense", "Gastos"],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                className={`filter-button${filter === value ? " is-active" : ""}`}
                aria-pressed={filter === value}
                onClick={() => setFilter(value)}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="search-field">
            <Icon name="search" size={15} />
            <label className="sr-only" htmlFor="movement-search">
              Buscar movimientos
            </label>
            <input
              id="movement-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar concepto"
              autoComplete="off"
            />
            {query ? (
              <button
                type="button"
                className="search-clear"
                onClick={() => setQuery("")}
                aria-label="Limpiar búsqueda"
              >
                <Icon name="close" size={13} />
              </button>
            ) : null}
          </div>
        </div>
      </div>

      {movements.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon" aria-hidden="true">
            <Icon name="receipt" size={22} />
          </span>
          <h3>Sin movimientos</h3>
          <p>Registra tu primer ingreso o gasto para empezar.</p>
          <a className="button button--primary button--inline" href="#nuevo-movimiento">
            Registrar movimiento
          </a>
        </div>
      ) : filtered.length === 0 ? (
        <div className="empty-state empty-state--compact">
          <span className="empty-icon" aria-hidden="true">
            <Icon name="search" size={20} />
          </span>
          <h3>Sin resultados</h3>
          <p>Ajusta la búsqueda o los filtros.</p>
          <button
            type="button"
            className="button button--ghost button--inline"
            onClick={() => {
              setFilter("all");
              setQuery("");
            }}
          >
            Limpiar filtros
          </button>
        </div>
      ) : (
        <div className="movement-groups">
          {groups.map((group) => (
            <section className="movement-group" key={group.key} aria-label={group.label}>
              <div className="group-head">
                <h3>{group.label}</h3>
                <span className="group-count">{group.movements.length}</span>
              </div>
              <ul className="movement-list">
                {group.movements.map((movement) => (
                  <MovementRow key={movement.id} movement={movement} onDelete={onDelete} />
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </section>
  );
}

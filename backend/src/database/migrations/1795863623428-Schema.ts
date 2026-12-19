import { MigrationInterface, QueryRunner } from "typeorm";

export class Schema1795863623428 implements MigrationInterface {
    name = 'Schema1795863623428'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "users" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "login" character varying(320) NOT NULL, "passwordHash" character varying(255) NOT NULL, "refreshTokenHash" character varying(64), "refreshTokenExpiresAt" TIMESTAMP WITH TIME ZONE, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_a3ffb1c0c8416b9fc6f907b7433" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE UNIQUE INDEX "uq_users_refresh_token_hash" ON "users"  ("refreshTokenHash") WHERE "refreshTokenHash" IS NOT NULL`);
        await queryRunner.query(`CREATE UNIQUE INDEX "uq_users_login" ON "users"  ("login") `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX "public"."uq_users_login"`);
        await queryRunner.query(`DROP INDEX "public"."uq_users_refresh_token_hash"`);
        await queryRunner.query(`DROP TABLE "users"`);
    }

}

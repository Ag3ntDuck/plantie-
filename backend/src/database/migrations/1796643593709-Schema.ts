import { MigrationInterface, QueryRunner } from "typeorm";

export class Schema1796643593709 implements MigrationInterface {
    name = 'Schema1796643593709'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX "public"."uq_users_login"`);
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "login"`);
        await queryRunner.query(`CREATE UNIQUE INDEX "uq_users_login" ON "users"  ("email") `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX "public"."uq_users_login"`);
        await queryRunner.query(`ALTER TABLE "users" ADD "login" character varying(320) NOT NULL`);
        await queryRunner.query(`CREATE UNIQUE INDEX "uq_users_login" ON "users" USING btree ("login") `);
    }

}

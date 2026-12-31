import { ComponentFixture, TestBed } from "@angular/core/testing";
import { FeatureChatForm } from "./feature-chat-form";

describe("FeatureChatList", () => {
    let component: FeatureChatForm;
    let fixture: ComponentFixture<FeatureChatForm>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [FeatureChatForm],
        }).compileComponents();

        fixture = TestBed.createComponent(FeatureChatForm);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
